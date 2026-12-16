using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Win32;

namespace CCGServerManager
{
    static class Program
    {
        private static Mutex appMutex;

        [STAThread]
        static void Main(string[] args)
        {
            bool createdNew;
            appMutex = new Mutex(true, "Local\\CCG_Unified_Server_Manager_SingleInstance", out createdNew);
            if (!createdNew)
            {
                MessageBox.Show(
                    "El Gestor de Servidores CCG ya se encuentra en ejecución.\nRevisa el ícono institucional junto al reloj de Windows (Bandeja del Sistema).",
                    "Gestor de Servidores CCG",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information
                );
                return;
            }

            bool autoStartServers = false;
            if (args != null)
            {
                foreach (string a in args)
                {
                    if (string.Equals(a, "--autostart", StringComparison.OrdinalIgnoreCase))
                    {
                        autoStartServers = true;
                    }
                }
            }

            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.Run(new MainForm(autoStartServers));
        }
    }

    public class ManagedService
    {
        public string Id;
        public string Title;
        public string Subtitle;
        public int MainPort;
        public int BackendPort;
        public string RepoUrl;
        public string GitBranch;
        public bool IsNextJs;
        public string EntryScript;
        public string FolderPath;
        public Color AccentColor;

        public Process ActiveProcess;
        public bool IsBusy;
        public string BusyText;
        public string LastCommit;
        public string TunnelUrl;

        // UI Controls
        public Panel CardPanel;
        public Label StatusBadge;
        public Label CommitLabel;
        public Label PathLabel;
        public Label TunnelLabel;
        public Button BtnStart;
        public Button BtnStop;
        public Button BtnRestart;
        public Button BtnUpdate;
        public Button BtnOpenWeb;
        public Button BtnCopyTunnel;
        public Button BtnOpenTunnel;
        public RichTextBox LogBox;
    }

    public class MainForm : Form
    {
        private const string REG_RUN_PATH = "SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run";
        private const string REG_KEY_NAME = "GestorServidoresCCG";
        private const string GAS_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbwzszh_oyXrFY8S5tQhg5_JkyXL7q97jVzYHgLnMn_K0-qVowwwel0hxhdZIIMi-YWD/exec?action=get_url";

        private List<ManagedService> services = new List<ManagedService>();
        private ManagedService qrService;
        private string configFilePath;
        private string backupRootDir;
        private int backupRetentionCount = 20;
        private string localIpAddress = "127.0.0.1";
        private bool allowExit = false;
        private bool initialAutoStart = false;

        private Process proxyProcess = null;
        private bool proxyEnabled = true;
        private bool proxyBusy = false;
        private Dictionary<string, string> extraIniSettings = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        private Label lblProxyStatus;
        private Button btnToggleProxy;
        private Label lblQrStatus;
        private Button btnToggleQr;
        private Button btnUpdateQr;
        private Button btnOpenQr;
        private Button btnBrowseQr;

        private CheckBox chkStartup;
        private TabControl tabLogs;
        private RichTextBox generalLogBox;
        private NotifyIcon trayIcon;
        private System.Windows.Forms.Timer statusTimer;
        private Label lblHeaderIp;

        public MainForm(bool autoStartServers)
        {
            this.initialAutoStart = autoStartServers;
            this.localIpAddress = DetectLocalIp();
            this.configFilePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "ccg_servers_config.ini");
            this.backupRootDir = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "backups_db");

            InitializeServicesModel();
            LoadConfig();

            BuildUserInterface();
            SetupTrayIcon();

            this.Load += async (s, e) =>
            {
                AppendLog(generalLogBox, "======================================================================");
                AppendLog(generalLogBox, "  CENTRO DE CONTROL DE SERVIDORES - COLEGIO CERRO GRANDE");
                AppendLog(generalLogBox, "  IP Red Local Detectada: " + localIpAddress);
                AppendLog(generalLogBox, "  Proxy Web Nombres LAN (:80): http://pruebas.ccg | simce.ccg | portal.ccg | labdesk.ccg | qr.ccg");
                AppendLog(generalLogBox, "======================================================================");

                RefreshAllGitCommits();
                UpdateAllStatuses();
                await FetchExistingTunnelUrlAsync();

                statusTimer = new System.Windows.Forms.Timer();
                statusTimer.Interval = 3000;
                statusTimer.Tick += (ts, te) => UpdateAllStatuses();
                statusTimer.Start();

                if (initialAutoStart)
                {
                    AppendLog(generalLogBox, "[AUTOSTART] Inicio automático con Windows activado. Verificando y arrancando los 4 servidores...");
                    await StartAllServicesAsync();
                }
                else if (proxyEnabled && AnyServiceRunning() && !IsPortListening(80))
                {
                    await EnsureProxyStartedAsync();
                }
            };

            this.FormClosing += MainForm_FormClosing;
        }

        private void InitializeServicesModel()
        {
            string baseDir = AppDomain.CurrentDomain.BaseDirectory.TrimEnd('\\', '/');
            string parentDir = Directory.GetParent(baseDir) != null ? Directory.GetParent(baseDir).FullName : baseDir;

            string defaultSimce = AutoDetectFolder(baseDir, parentDir, new string[] { "ENSAYOS SIMCE", "local_CCG_Plataforma_Ensayos" }, false);
            string defaultPruebas = AutoDetectFolder(baseDir, parentDir, new string[] { "PRUEBAS CCG", "PRUEBAS_CCG" }, true);
            string defaultUnified = AutoDetectFolder(baseDir, parentDir, new string[] { "UNIFIED PLATAFORM", "UNIFIED PLATFORM", "local_CCG_Portal_Unificado_Plataformas" }, false);
            string defaultLabdesk = AutoDetectFolder(baseDir, parentDir, new string[] { "labdesk", "LabDesk", "labmanager", "LabManager" }, false);
            string defaultQr = AutoDetectFolder(baseDir, parentDir, new string[] { "QR local colegio", "local_CCG_QR_Eventos", "QR_Eventos" }, false);

            services.Add(new ManagedService
            {
                Id = "SIMCE",
                Title = "1. Plataforma Ensayos SIMCE",
                Subtitle = "Frontend :3300  |  API Backend :3001",
                MainPort = 3300,
                BackendPort = 3001,
                RepoUrl = "https://github.com/pabascal-afk/local_CCG_Plataforma_Ensayos.git",
                GitBranch = "main",
                IsNextJs = true,
                EntryScript = "server.js",
                FolderPath = defaultSimce,
                AccentColor = Color.FromArgb(37, 99, 235), // Blue
                LastCommit = "Verificando...",
                TunnelUrl = ""
            });

            services.Add(new ManagedService
            {
                Id = "PRUEBAS",
                Title = "2. Plataforma Pruebas CCG",
                Subtitle = "Frontend :3600  |  API Backend :3601",
                MainPort = 3600,
                BackendPort = 3601,
                RepoUrl = "https://github.com/pabascal-afk/local_CCG_Plataforma_Ensayos.git",
                GitBranch = "pruebas-ccg",
                IsNextJs = true,
                EntryScript = "server.js",
                FolderPath = defaultPruebas,
                AccentColor = Color.FromArgb(5, 150, 105), // Emerald
                LastCommit = "Verificando...",
                TunnelUrl = ""
            });

            services.Add(new ManagedService
            {
                Id = "UNIFIED",
                Title = "3. Portal Unificado (Unified Platform)",
                Subtitle = "Servidor :9000  |  Túnel Público Cloudflare",
                MainPort = 9000,
                BackendPort = 0,
                RepoUrl = "https://github.com/pabascal-afk/local_CCG_Portal_Unificado_Plataformas.git",
                GitBranch = "main",
                IsNextJs = false,
                EntryScript = "server\\index.js",
                FolderPath = defaultUnified,
                AccentColor = Color.FromArgb(124, 58, 237), // Purple
                LastCommit = "Verificando...",
                TunnelUrl = "Sin túnel detectado aún"
            });

            services.Add(new ManagedService
            {
                Id = "LABDESK",
                Title = "4. LabDesk (Control de Aula)",
                Subtitle = "Dashboard :3000  |  Botonera Docente",
                MainPort = 3000,
                BackendPort = 0,
                RepoUrl = "https://github.com/pabascal-afk/labdeskUbuntu.git",
                GitBranch = "main",
                IsNextJs = false,
                EntryScript = "server\\src\\index.js",
                FolderPath = defaultLabdesk,
                AccentColor = Color.FromArgb(234, 88, 12), // Warm Orange / Amber
                LastCommit = "Verificando...",
                TunnelUrl = ""
            });

            qrService = new ManagedService
            {
                Id = "QR",
                Title = "QR Eventos CCG",
                Subtitle = "Tablets LAN :3800  |  HTTPS :3843",
                MainPort = 3800,
                BackendPort = 0,
                RepoUrl = "https://github.com/pabascal-afk/local_CCG_QR_Eventos.git",
                GitBranch = "main",
                IsNextJs = false,
                EntryScript = "server.js",
                FolderPath = defaultQr,
                AccentColor = Color.FromArgb(14, 165, 233),
                LastCommit = "Verificando...",
                TunnelUrl = ""
            };
        }

        private string AutoDetectFolder(string baseDir, string parentDir, string[] folderNames, bool isPruebas)
        {
            // 1. Check if current baseDir matches
            string baseName = Path.GetFileName(baseDir).ToUpperInvariant();
            foreach (string name in folderNames)
            {
                if (baseName.Contains(name.ToUpperInvariant()))
                {
                    return baseDir;
                }
            }

            // 2. Check sibling directories in parentDir
            foreach (string name in folderNames)
            {
                string candidate = Path.Combine(parentDir, name);
                if (Directory.Exists(candidate))
                {
                    return candidate;
                }
            }

            // 3. Check Desktop, Documents\GitHub, Documents\antigravity, Documents, Documents\New folder, parentDir\New folder
            string desktop = Environment.GetFolderPath(Environment.SpecialFolder.Desktop);
            string myDocs = Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments);
            string userProfile = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);

            List<string> candidateRoots = new List<string>();
            if (!string.IsNullOrEmpty(desktop)) candidateRoots.Add(desktop);
            if (!string.IsNullOrEmpty(myDocs))
            {
                candidateRoots.Add(Path.Combine(myDocs, "GitHub"));
                candidateRoots.Add(Path.Combine(myDocs, "antigravity"));
                candidateRoots.Add(myDocs);
                candidateRoots.Add(Path.Combine(myDocs, "New folder"));
            }
            if (!string.IsNullOrEmpty(parentDir))
            {
                candidateRoots.Add(Path.Combine(parentDir, "New folder"));
                try
                {
                    DirectoryInfo grandParent = Directory.GetParent(parentDir);
                    if (grandParent != null)
                    {
                        candidateRoots.Add(Path.Combine(grandParent.FullName, "New folder"));
                    }
                }
                catch { }
            }
            if (!string.IsNullOrEmpty(userProfile))
            {
                candidateRoots.Add(Path.Combine(userProfile, "Documents", "GitHub"));
                candidateRoots.Add(Path.Combine(userProfile, "Documents", "New folder"));
                candidateRoots.Add(Path.Combine(userProfile, "New folder"));
            }

            foreach (string root in candidateRoots)
            {
                if (!Directory.Exists(root)) continue;
                foreach (string name in folderNames)
                {
                    string candidate = Path.Combine(root, name);
                    if (Directory.Exists(candidate))
                    {
                        return candidate;
                    }
                }
            }

            // Default fallback path in parentDir
            return Path.Combine(parentDir, folderNames[0]);
        }

        private void LoadConfig()
        {
            if (!File.Exists(configFilePath))
            {
                SaveConfig();
                return;
            }
            try
            {
                string[] lines = File.ReadAllLines(configFilePath, Encoding.UTF8);
                foreach (string line in lines)
                {
                    if (string.IsNullOrWhiteSpace(line) || line.StartsWith("#")) continue;
                    int eq = line.IndexOf('=');
                    if (eq <= 0) continue;
                    string key = line.Substring(0, eq).Trim();
                    string val = line.Substring(eq + 1).Trim();
                    if (string.IsNullOrEmpty(val)) continue;

                    if (string.Equals(key, "PROXY_ENABLED", StringComparison.OrdinalIgnoreCase))
                    {
                        proxyEnabled = !string.Equals(val, "false", StringComparison.OrdinalIgnoreCase) && val != "0";
                        continue;
                    }
                    if (string.Equals(key, "BACKUP_DIR", StringComparison.OrdinalIgnoreCase))
                    {
                        backupRootDir = val;
                        continue;
                    }
                    if (string.Equals(key, "BACKUP_RETENTION", StringComparison.OrdinalIgnoreCase))
                    {
                        int parsedRetention;
                        if (int.TryParse(val, out parsedRetention) && parsedRetention >= 0)
                        {
                            backupRetentionCount = parsedRetention;
                        }
                        continue;
                    }

                    bool matchedService = false;
                    foreach (ManagedService s in GetAllManagedServices())
                    {
                        if (string.Equals(key, s.Id + "_PATH", StringComparison.OrdinalIgnoreCase))
                        {
                            matchedService = true;
                            if (Directory.Exists(val) || !Directory.Exists(s.FolderPath))
                            {
                                s.FolderPath = val;
                            }
                        }
                    }

                    if (!matchedService)
                    {
                        extraIniSettings[key] = val;
                    }
                }
            }
            catch { }
        }

        private List<ManagedService> GetAllManagedServices()
        {
            List<ManagedService> list = new List<ManagedService>(services);
            if (qrService != null) list.Add(qrService);
            return list;
        }

        private void SaveConfig()
        {
            try
            {
                StringBuilder sb = new StringBuilder();
                sb.AppendLine("# Configuración de Rutas - Gestor de Servidores CCG");
                foreach (ManagedService s in GetAllManagedServices())
                {
                    sb.AppendLine(s.Id + "_PATH=" + s.FolderPath);
                }
                sb.AppendLine("PROXY_ENABLED=" + (proxyEnabled ? "true" : "false"));
                sb.AppendLine("BACKUP_DIR=" + backupRootDir);
                sb.AppendLine("BACKUP_RETENTION=" + backupRetentionCount.ToString());
                foreach (KeyValuePair<string, string> kv in extraIniSettings)
                {
                    sb.AppendLine(kv.Key + "=" + kv.Value);
                }
                File.WriteAllText(configFilePath, sb.ToString(), Encoding.UTF8);
            }
            catch { }
        }

        private void BuildUserInterface()
        {
            this.Text = "Gestor Unificado de Servidores CCG • Colegio Cerro Grande";
            this.Size = new Size(1360, 795);
            this.MinimumSize = new Size(1180, 715);
            this.StartPosition = FormStartPosition.CenterScreen;
            this.BackColor = Color.FromArgb(241, 245, 249);
            this.Font = new Font("Segoe UI", 9F, FontStyle.Regular);

            try
            {
                string icoPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "app.ico");
                if (File.Exists(icoPath))
                {
                    this.Icon = new Icon(icoPath);
                }
                else
                {
                    this.Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
                }
            }
            catch { }

            // 1. TOP HEADER BAR
            Panel headerPanel = new Panel
            {
                Dock = DockStyle.Top,
                Height = 68,
                BackColor = Color.FromArgb(15, 23, 42),
                Padding = new Padding(18, 10, 18, 10)
            };

            Label lblTitle = new Label
            {
                Text = "COLEGIO CERRO GRANDE  •  CENTRO DE SERVIDORES",
                ForeColor = Color.White,
                Font = new Font("Segoe UI", 12F, FontStyle.Bold),
                AutoSize = true,
                Location = new Point(18, 11)
            };

            lblHeaderIp = new Label
            {
                Text = string.Format("IP Servidor LAN: {0}   |   SIMCE (:3300) • PRUEBAS (:3600) • UNIFIED (:9000 + Túnel) • LABDESK (:3000) • QR (:3800) • PROXY (:80)", localIpAddress),
                ForeColor = Color.FromArgb(148, 163, 184),
                Font = new Font("Segoe UI", 8.8F, FontStyle.Regular),
                AutoSize = true,
                Location = new Point(18, 37)
            };

            // Global action buttons on the right of header
            FlowLayoutPanel headerActions = new FlowLayoutPanel
            {
                Dock = DockStyle.Right,
                AutoSize = true,
                FlowDirection = FlowDirection.LeftToRight,
                WrapContents = false,
                Padding = new Padding(0, 6, 0, 0),
                BackColor = Color.Transparent
            };

            Button btnStartAll = CreateStyledButton("▶ Iniciar los 4", Color.FromArgb(22, 163, 74), Color.White, 125, 34);
            btnStartAll.Click += async (s, e) => await StartAllServicesAsync();

            Button btnStopAll = CreateStyledButton("⏹ Detener Todos", Color.FromArgb(220, 38, 38), Color.White, 130, 34);
            btnStopAll.Click += async (s, e) => await StopAllServicesAsync();

            Button btnUpdateAll = CreateStyledButton("⬇️ Actualizar los 4", Color.FromArgb(37, 99, 235), Color.White, 150, 34);
            btnUpdateAll.Click += async (s, e) => await UpdateAllServicesAsync();

            Button btnOpenBackups = CreateStyledButton("📂 Respaldos", Color.FromArgb(71, 85, 105), Color.White, 110, 34);
            btnOpenBackups.Click += (s, e) => OpenBackupsFolder();

            headerActions.Controls.Add(btnStartAll);
            headerActions.Controls.Add(btnStopAll);
            headerActions.Controls.Add(btnUpdateAll);
            headerActions.Controls.Add(btnOpenBackups);

            headerPanel.Controls.Add(headerActions);
            headerPanel.Controls.Add(lblTitle);
            headerPanel.Controls.Add(lblHeaderIp);

            // 2. SUB-BAR FOR WINDOWS AUTOSTART & QUICK INFO
            Panel subHeader = new Panel
            {
                Dock = DockStyle.Top,
                Height = 38,
                BackColor = Color.FromArgb(226, 232, 240),
                Padding = new Padding(18, 6, 18, 6)
            };

            chkStartup = new CheckBox
            {
                Text = "Iniciar automáticamente con Windows y encender los 4 servidores al arrancar el equipo",
                Font = new Font("Segoe UI", 9F, FontStyle.Bold),
                ForeColor = Color.FromArgb(30, 41, 59),
                AutoSize = true,
                Location = new Point(18, 8),
                Checked = IsStartupEnabled()
            };
            chkStartup.CheckedChanged += (s, e) => SetStartupEnabled(chkStartup.Checked);

            Label lblTrayHint = new Label
            {
                Text = "💡 Al cerrar esta ventana (X), los servidores seguirán activos junto al reloj de Windows.",
                Font = new Font("Segoe UI", 8.5F, FontStyle.Italic),
                ForeColor = Color.FromArgb(71, 85, 105),
                AutoSize = true,
                Dock = DockStyle.Right
            };

            subHeader.Controls.Add(lblTrayHint);
            subHeader.Controls.Add(chkStartup);

            // 2.5 BAR FOR PORT 80 FRIENDLY DNS REVERSE PROXY (UDM PRO / LAN)
            Panel proxyBar = new Panel
            {
                Dock = DockStyle.Top,
                Height = 36,
                BackColor = Color.FromArgb(238, 242, 255),
                Padding = new Padding(18, 4, 18, 4)
            };

            lblProxyStatus = new Label
            {
                Text = "⚪ Proxy Web (:80): VERIFICANDO...",
                Font = new Font("Segoe UI", 8.6F, FontStyle.Bold),
                ForeColor = Color.FromArgb(30, 41, 59),
                AutoSize = true,
                Location = new Point(18, 9)
            };

            FlowLayoutPanel proxyActions = new FlowLayoutPanel
            {
                Dock = DockStyle.Right,
                AutoSize = true,
                FlowDirection = FlowDirection.LeftToRight,
                WrapContents = false,
                Padding = new Padding(0, 2, 0, 0),
                BackColor = Color.Transparent
            };

            btnToggleProxy = CreateStyledButton("▶ Activar Proxy :80", Color.FromArgb(79, 70, 229), Color.White, 138, 25);
            btnToggleProxy.Font = new Font("Segoe UI", 7.8F, FontStyle.Bold);
            btnToggleProxy.Click += async (s, e) => await ToggleProxyAsync();

            Button btnUnifiGuide = CreateStyledButton("🧭 Guía UDM Pro / Nombres", Color.FromArgb(51, 65, 85), Color.White, 170, 25);
            btnUnifiGuide.Font = new Font("Segoe UI", 7.8F, FontStyle.Bold);
            btnUnifiGuide.Click += (s, e) => ShowUniFiGuideDialog();

            proxyActions.Controls.Add(btnToggleProxy);
            proxyActions.Controls.Add(btnUnifiGuide);
            proxyBar.Controls.Add(proxyActions);
            proxyBar.Controls.Add(lblProxyStatus);

            // 2.6 COMPACT BAR FOR QR EVENTOS (NO LARGE CARD)
            Panel qrBar = new Panel
            {
                Dock = DockStyle.Top,
                Height = 34,
                BackColor = Color.FromArgb(240, 249, 255),
                Padding = new Padding(18, 4, 18, 4)
            };

            lblQrStatus = new Label
            {
                Text = "⚪ QR Eventos (:3800): VERIFICANDO...",
                Font = new Font("Segoe UI", 8.5F, FontStyle.Bold),
                ForeColor = Color.FromArgb(30, 41, 59),
                AutoSize = true,
                Location = new Point(18, 8)
            };

            FlowLayoutPanel qrActions = new FlowLayoutPanel
            {
                Dock = DockStyle.Right,
                AutoSize = true,
                FlowDirection = FlowDirection.LeftToRight,
                WrapContents = false,
                Padding = new Padding(0, 1, 0, 0),
                BackColor = Color.Transparent
            };

            btnToggleQr = CreateStyledButton("▶ Encender QR", Color.FromArgb(2, 132, 199), Color.White, 118, 24);
            btnToggleQr.Font = new Font("Segoe UI", 7.8F, FontStyle.Bold);
            btnToggleQr.Click += async (s, e) => await ToggleQrAsync();

            btnUpdateQr = CreateStyledButton("⬇ Git", Color.FromArgb(37, 99, 235), Color.White, 64, 24);
            btnUpdateQr.Font = new Font("Segoe UI", 7.8F, FontStyle.Bold);
            btnUpdateQr.Click += async (s, e) => await UpdateServiceAsync(qrService);

            btnOpenQr = CreateStyledButton("🌐 Abrir", Color.FromArgb(51, 65, 85), Color.White, 76, 24);
            btnOpenQr.Font = new Font("Segoe UI", 7.8F, FontStyle.Bold);
            btnOpenQr.Click += (s, e) => Process.Start(new ProcessStartInfo("http://localhost:3800") { UseShellExecute = true });

            btnBrowseQr = CreateStyledButton("📁", Color.FromArgb(100, 116, 139), Color.White, 34, 24);
            btnBrowseQr.Font = new Font("Segoe UI", 7.8F, FontStyle.Bold);
            btnBrowseQr.Click += (s, e) => BrowseServiceFolder(qrService);

            qrActions.Controls.Add(btnToggleQr);
            qrActions.Controls.Add(btnUpdateQr);
            qrActions.Controls.Add(btnOpenQr);
            qrActions.Controls.Add(btnBrowseQr);
            qrBar.Controls.Add(qrActions);
            qrBar.Controls.Add(lblQrStatus);

            // 3. CARDS CONTAINER (4 COLUMNS)
            TableLayoutPanel cardsGrid = new TableLayoutPanel
            {
                Dock = DockStyle.Top,
                Height = 310,
                ColumnCount = 4,
                RowCount = 1,
                Padding = new Padding(12, 10, 12, 6),
                BackColor = Color.FromArgb(241, 245, 249)
            };
            cardsGrid.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 25F));
            cardsGrid.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 25F));
            cardsGrid.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 25F));
            cardsGrid.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 25F));
            cardsGrid.RowStyles.Add(new RowStyle(SizeType.Percent, 100F));

            for (int i = 0; i < services.Count; i++)
            {
                Panel card = BuildServiceCard(services[i]);
                cardsGrid.Controls.Add(card, i, 0);
            }

            // 4. BOTTOM LOGS TAB CONTROL
            Panel logsContainer = new Panel
            {
                Dock = DockStyle.Fill,
                Padding = new Padding(14, 4, 14, 12),
                BackColor = Color.FromArgb(241, 245, 249)
            };

            tabLogs = new TabControl
            {
                Dock = DockStyle.Fill,
                Font = new Font("Segoe UI", 9F, FontStyle.Bold)
            };

            TabPage tabGeneral = new TabPage("📋 Registro General y Actualizaciones");
            generalLogBox = CreateTerminalBox();
            tabGeneral.Controls.Add(generalLogBox);
            tabLogs.TabPages.Add(tabGeneral);

            foreach (ManagedService srv in services)
            {
                TabPage tp = new TabPage(string.Format("🖥 Consola {0} (:{1})", srv.Id, srv.MainPort));
                srv.LogBox = CreateTerminalBox();
                tp.Controls.Add(srv.LogBox);
                tabLogs.TabPages.Add(tp);
            }

            if (qrService != null)
            {
                TabPage tpQr = new TabPage("📱 Consola QR (:3800)");
                qrService.LogBox = CreateTerminalBox();
                tpQr.Controls.Add(qrService.LogBox);
                tabLogs.TabPages.Add(tpQr);
            }

            logsContainer.Controls.Add(tabLogs);

            // Add in docking order
            this.Controls.Add(logsContainer);
            this.Controls.Add(cardsGrid);
            this.Controls.Add(qrBar);
            this.Controls.Add(proxyBar);
            this.Controls.Add(subHeader);
            this.Controls.Add(headerPanel);
        }

        private Panel BuildServiceCard(ManagedService srv)
        {
            Panel card = new Panel
            {
                Dock = DockStyle.Fill,
                Margin = new Padding(6),
                BackColor = Color.White,
                BorderStyle = BorderStyle.FixedSingle
            };
            srv.CardPanel = card;

            // Top color strip
            Panel topStrip = new Panel
            {
                Dock = DockStyle.Top,
                Height = 6,
                BackColor = srv.AccentColor
            };

            Panel body = new Panel
            {
                Dock = DockStyle.Fill,
                Padding = new Padding(12, 8, 12, 8)
            };

            // Server Logo Icon (36x36)
            PictureBox picLogo = new PictureBox
            {
                Location = new Point(12, 8),
                Size = new Size(36, 36),
                SizeMode = PictureBoxSizeMode.Zoom,
                BackColor = Color.Transparent
            };
            try
            {
                string exeDir = AppDomain.CurrentDomain.BaseDirectory;
                string icoName = srv.Id == "SIMCE" ? "app_simce.ico" : (srv.Id == "PRUEBAS" ? "app_pruebas.ico" : (srv.Id == "LABDESK" ? "app_labdesk.ico" : "app.ico"));
                string icoFull = Path.Combine(exeDir, icoName);
                if (!File.Exists(icoFull) && !string.IsNullOrEmpty(srv.FolderPath))
                    icoFull = Path.Combine(srv.FolderPath, icoName);
                if (!File.Exists(icoFull))
                    icoFull = Path.Combine(exeDir, "app.ico");
                if (File.Exists(icoFull))
                {
                    using (Icon ic = new Icon(icoFull, 48, 48))
                    {
                        picLogo.Image = ic.ToBitmap();
                    }
                }
            }
            catch { }

            // Title & Subtitle
            Label lblTitle = new Label
            {
                Text = srv.Title,
                Font = new Font("Segoe UI", 10.2F, FontStyle.Bold),
                ForeColor = Color.FromArgb(15, 23, 42),
                Location = new Point(54, 7),
                AutoSize = true
            };

            Label lblSub = new Label
            {
                Text = srv.Subtitle,
                Font = new Font("Segoe UI", 8.0F, FontStyle.Regular),
                ForeColor = Color.FromArgb(100, 116, 139),
                Location = new Point(54, 29),
                AutoSize = true
            };
            body.Controls.Add(picLogo);

            // Status Badge
            Label badge = new Label
            {
                Text = "VERIFICANDO...",
                Font = new Font("Segoe UI", 8.5F, FontStyle.Bold),
                TextAlign = ContentAlignment.MiddleCenter,
                Location = new Point(12, 54),
                Size = new Size(295, 26),
                Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right,
                BackColor = Color.FromArgb(226, 232, 240),
                ForeColor = Color.FromArgb(51, 65, 85)
            };
            srv.StatusBadge = badge;

            // Git commit label
            Label lblCommit = new Label
            {
                Text = "Git: " + srv.LastCommit,
                Font = new Font("Consolas", 8.2F, FontStyle.Regular),
                ForeColor = Color.FromArgb(71, 85, 105),
                Location = new Point(12, 86),
                Size = new Size(295, 18),
                Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right,
                AutoEllipsis = true
            };
            srv.CommitLabel = lblCommit;

            // Folder Path & Browse button
            Label lblPath = new Label
            {
                Text = "Carpeta: " + srv.FolderPath,
                Font = new Font("Segoe UI", 7.8F, FontStyle.Regular),
                ForeColor = Color.FromArgb(100, 116, 139),
                Location = new Point(12, 106),
                Size = new Size(225, 18),
                Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right,
                AutoEllipsis = true
            };
            srv.PathLabel = lblPath;

            Button btnBrowse = new Button
            {
                Text = "📁 Ruta",
                Font = new Font("Segoe UI", 7.5F, FontStyle.Bold),
                Size = new Size(66, 22),
                Location = new Point(241, 103),
                Anchor = AnchorStyles.Top | AnchorStyles.Right,
                BackColor = Color.FromArgb(241, 245, 249),
                FlatStyle = FlatStyle.Flat,
                Cursor = Cursors.Hand
            };
            btnBrowse.FlatAppearance.BorderColor = Color.FromArgb(203, 213, 225);
            btnBrowse.Click += (s, e) => BrowseServiceFolder(srv);

            // Tunnel or Network Box (Row at Y=130)
            Panel infoBox = new Panel
            {
                Location = new Point(12, 130),
                Size = new Size(295, 50),
                Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right,
                BackColor = Color.FromArgb(248, 250, 252),
                BorderStyle = BorderStyle.FixedSingle
            };

            if (srv.Id == "UNIFIED")
            {
                Label lblTunHeader = new Label
                {
                    Text = "☁️ Túnel Cloudflare Público:",
                    Font = new Font("Segoe UI", 7.8F, FontStyle.Bold),
                    ForeColor = Color.FromArgb(109, 40, 217),
                    Location = new Point(6, 4),
                    AutoSize = true
                };

                Label lblTunUrl = new Label
                {
                    Text = srv.TunnelUrl,
                    Font = new Font("Consolas", 8F, FontStyle.Bold),
                    ForeColor = Color.FromArgb(30, 41, 59),
                    Location = new Point(6, 22),
                    Size = new Size(185, 20),
                    AutoEllipsis = true
                };
                srv.TunnelLabel = lblTunUrl;

                Button btnCopyTun = new Button
                {
                    Text = "Copiar",
                    Font = new Font("Segoe UI", 7.2F, FontStyle.Bold),
                    Size = new Size(46, 22),
                    Location = new Point(194, 19),
                    Anchor = AnchorStyles.Top | AnchorStyles.Right,
                    BackColor = Color.White,
                    FlatStyle = FlatStyle.Flat,
                    Cursor = Cursors.Hand
                };
                btnCopyTun.Click += (s, e) =>
                {
                    if (!string.IsNullOrEmpty(srv.TunnelUrl) && srv.TunnelUrl.StartsWith("http"))
                    {
                        Clipboard.SetText(srv.TunnelUrl);
                        AppendLog(generalLogBox, "[TÚNEL] URL copiada al portapapeles: " + srv.TunnelUrl);
                    }
                };

                Button btnOpenTun = new Button
                {
                    Text = "Abrir",
                    Font = new Font("Segoe UI", 7.2F, FontStyle.Bold),
                    Size = new Size(46, 22),
                    Location = new Point(243, 19),
                    Anchor = AnchorStyles.Top | AnchorStyles.Right,
                    BackColor = Color.White,
                    FlatStyle = FlatStyle.Flat,
                    Cursor = Cursors.Hand
                };
                btnOpenTun.Click += (s, e) =>
                {
                    if (!string.IsNullOrEmpty(srv.TunnelUrl) && srv.TunnelUrl.StartsWith("http"))
                    {
                        Process.Start(new ProcessStartInfo(srv.TunnelUrl) { UseShellExecute = true });
                    }
                };

                infoBox.Controls.Add(lblTunHeader);
                infoBox.Controls.Add(lblTunUrl);
                infoBox.Controls.Add(btnCopyTun);
                infoBox.Controls.Add(btnOpenTun);
            }
            else if (srv.Id == "LABDESK")
            {
                Label lblLabAdmin = new Label
                {
                    Text = string.Format("🌐 Admin: http://{0}:{1}", localIpAddress, srv.MainPort),
                    Font = new Font("Consolas", 7.6F, FontStyle.Regular),
                    ForeColor = Color.FromArgb(51, 65, 85),
                    Location = new Point(6, 4),
                    Size = new Size(205, 18),
                    AutoEllipsis = true
                };
                Label lblLabBotonera = new Label
                {
                    Text = string.Format("🎛️ Docente: http://{0}:{1}/botonera", localIpAddress, srv.MainPort),
                    Font = new Font("Consolas", 7.6F, FontStyle.Bold),
                    ForeColor = Color.FromArgb(194, 65, 12),
                    Location = new Point(6, 24),
                    Size = new Size(205, 18),
                    AutoEllipsis = true
                };

                Button btnBotonera = new Button
                {
                    Text = "Botonera",
                    Font = new Font("Segoe UI", 7.2F, FontStyle.Bold),
                    Size = new Size(66, 24),
                    Location = new Point(220, 12),
                    Anchor = AnchorStyles.Top | AnchorStyles.Right,
                    BackColor = Color.White,
                    FlatStyle = FlatStyle.Flat,
                    Cursor = Cursors.Hand
                };
                btnBotonera.Click += (s, e) =>
                {
                    Process.Start(new ProcessStartInfo(string.Format("http://localhost:{0}/botonera", srv.MainPort)) { UseShellExecute = true });
                };

                infoBox.Controls.Add(lblLabAdmin);
                infoBox.Controls.Add(lblLabBotonera);
                infoBox.Controls.Add(btnBotonera);
            }
            else
            {
                Label lblLanInfo = new Label
                {
                    Text = string.Format("🌐 Acceso Red Local (LAN):\nhttp://{0}:{1}", localIpAddress, srv.MainPort),
                    Font = new Font("Consolas", 8.2F, FontStyle.Regular),
                    ForeColor = Color.FromArgb(51, 65, 85),
                    Location = new Point(6, 7),
                    AutoSize = true
                };
                infoBox.Controls.Add(lblLanInfo);
            }

            // Action Buttons Row 1: Iniciar | Detener | Reiniciar (Y=188)
            Button btnStart = CreateStyledButton("▶ Iniciar", Color.FromArgb(22, 163, 74), Color.White, 88, 30);
            btnStart.Location = new Point(12, 188);
            btnStart.Click += async (s, e) => await StartServiceAsync(srv);
            srv.BtnStart = btnStart;

            Button btnStop = CreateStyledButton("⏹ Detener", Color.FromArgb(220, 38, 38), Color.White, 88, 30);
            btnStop.Location = new Point(106, 188);
            btnStop.Click += async (s, e) => await StopServiceAsync(srv);
            srv.BtnStop = btnStop;

            Button btnRestart = CreateStyledButton("🔄 Reiniciar", Color.FromArgb(217, 119, 6), Color.White, 95, 30);
            btnRestart.Location = new Point(200, 188);
            btnRestart.Click += async (s, e) =>
            {
                await StopServiceAsync(srv);
                await StartServiceAsync(srv);
            };
            srv.BtnRestart = btnRestart;

            // Action Buttons Row 2: Actualizar | Abrir en Navegador (Y=226)
            string updateBtnText = srv.Id == "LABDESK" ? "⬇️ Actualizar (Git)" : (srv.IsNextJs ? "⬇️ Actualizar (Git + Build)" : "⬇️ Actualizar (Git)");
            Button btnUpdate = CreateStyledButton(updateBtnText, srv.AccentColor, Color.White, 182, 34);
            btnUpdate.Location = new Point(12, 226);
            btnUpdate.Click += async (s, e) => await UpdateServiceAsync(srv);
            srv.BtnUpdate = btnUpdate;

            string openBtnText = srv.Id == "LABDESK" ? "🌐 Admin" : "🌐 Abrir Web";
            Button btnOpenWeb = CreateStyledButton(openBtnText, Color.FromArgb(51, 65, 85), Color.White, 95, 34);
            btnOpenWeb.Location = new Point(200, 226);
            btnOpenWeb.Click += (s, e) =>
            {
                string url = string.Format("http://localhost:{0}", srv.MainPort);
                Process.Start(new ProcessStartInfo(url) { UseShellExecute = true });
            };
            srv.BtnOpenWeb = btnOpenWeb;
            btnOpenWeb.Location = new Point(220, 226);
            btnOpenWeb.Click += (s, e) =>
            {
                string url = string.Format("http://localhost:{0}", srv.MainPort);
                Process.Start(new ProcessStartInfo(url) { UseShellExecute = true });
            };
            srv.BtnOpenWeb = btnOpenWeb;

            body.Controls.Add(lblTitle);
            body.Controls.Add(lblSub);
            body.Controls.Add(badge);
            body.Controls.Add(lblCommit);
            body.Controls.Add(lblPath);
            body.Controls.Add(btnBrowse);
            body.Controls.Add(infoBox);
            body.Controls.Add(btnStart);
            body.Controls.Add(btnStop);
            body.Controls.Add(btnRestart);
            body.Controls.Add(btnUpdate);
            body.Controls.Add(btnOpenWeb);

            card.Controls.Add(body);
            card.Controls.Add(topStrip);

            return card;
        }

        private Button CreateStyledButton(string text, Color bg, Color fg, int width, int height)
        {
            Button btn = new Button
            {
                Text = text,
                Size = new Size(width, height),
                BackColor = bg,
                ForeColor = fg,
                FlatStyle = FlatStyle.Flat,
                Font = new Font("Segoe UI", 8.2F, FontStyle.Bold),
                Cursor = Cursors.Hand
            };
            btn.FlatAppearance.BorderSize = 0;
            return btn;
        }

        private RichTextBox CreateTerminalBox()
        {
            return new RichTextBox
            {
                Dock = DockStyle.Fill,
                BackColor = Color.FromArgb(15, 23, 42),
                ForeColor = Color.FromArgb(226, 232, 240),
                Font = new Font("Consolas", 9F, FontStyle.Regular),
                ReadOnly = true,
                BorderStyle = BorderStyle.None,
                DetectUrls = true
            };
        }

        private void SetupTrayIcon()
        {
            ContextMenu trayMenu = new ContextMenu();
            trayMenu.MenuItems.Add("🖥️ Mostrar Panel de Control CCG", (s, e) => ShowMainWindow());
            trayMenu.MenuItems.Add("-");
            trayMenu.MenuItems.Add("▶ Iniciar los 4 Servidores", async (s, e) => await StartAllServicesAsync());
            trayMenu.MenuItems.Add("⬇️ Actualizar los 4 Servidores", async (s, e) =>
            {
                ShowMainWindow();
                await UpdateAllServicesAsync();
            });
            trayMenu.MenuItems.Add("📂 Abrir Carpeta de Respaldos DB", (s, e) => OpenBackupsFolder());
            trayMenu.MenuItems.Add("-");
            trayMenu.MenuItems.Add("🌐 Abrir Ensayos SIMCE (:3300)", (s, e) => Process.Start("http://localhost:3300"));
            trayMenu.MenuItems.Add("🌐 Abrir Pruebas CCG (:3600)", (s, e) => Process.Start("http://localhost:3600"));
            trayMenu.MenuItems.Add("🌐 Abrir Portal Unificado (:9000)", (s, e) => Process.Start("http://localhost:9000"));
            trayMenu.MenuItems.Add("🌐 Abrir LabDesk Dashboard (:3000)", (s, e) => Process.Start("http://localhost:3000"));
            trayMenu.MenuItems.Add("🎛️ Abrir LabDesk Botonera (:3000/botonera)", (s, e) => Process.Start("http://localhost:3000/botonera"));
            trayMenu.MenuItems.Add("📱 Abrir QR Eventos (:3800)", (s, e) => Process.Start("http://localhost:3800"));
            trayMenu.MenuItems.Add("-");
            trayMenu.MenuItems.Add("❌ Apagar Todos los Servidores y Salir", async (s, e) =>
            {
                allowExit = true;
                await StopAllServicesAsync();
                await StopProxyAsync();
                trayIcon.Visible = false;
                Application.Exit();
            });

            trayIcon = new NotifyIcon
            {
                Text = "Gestor de Servidores CCG (SIMCE / Pruebas / Unified / LabDesk)",
                Icon = this.Icon ?? SystemIcons.Application,
                ContextMenu = trayMenu,
                Visible = true
            };
            trayIcon.DoubleClick += (s, e) => ShowMainWindow();
        }

        private void ShowMainWindow()
        {
            this.Show();
            this.WindowState = FormWindowState.Normal;
            this.BringToFront();
            this.Activate();
        }

        private void MainForm_FormClosing(object sender, FormClosingEventArgs e)
        {
            if (!allowExit && e.CloseReason == CloseReason.UserClosing)
            {
                e.Cancel = true;
                this.Hide();
                trayIcon.ShowBalloonTip(
                    3000,
                    "Gestor de Servidores CCG Activo",
                    "Los servidores continúan funcionando en segundo plano. Haz doble clic en este ícono para abrir el panel.",
                    ToolTipIcon.Info
                );
            }
        }

        private void BrowseServiceFolder(ManagedService srv)
        {
            using (FolderBrowserDialog fbd = new FolderBrowserDialog())
            {
                fbd.Description = "Selecciona la carpeta raíz de: " + srv.Title;
                if (Directory.Exists(srv.FolderPath))
                {
                    fbd.SelectedPath = srv.FolderPath;
                }
                if (fbd.ShowDialog(this) == DialogResult.OK)
                {
                    srv.FolderPath = fbd.SelectedPath;
                    if (srv.PathLabel != null)
                        srv.PathLabel.Text = "Carpeta: " + srv.FolderPath;
                    SaveConfig();
                    RefreshGitCommit(srv);
                    AppendLog(generalLogBox, string.Format("[CONFIG] Ruta de {0} actualizada a: {1}", srv.Id, srv.FolderPath));
                }
            }
        }

        // =========================================================================
        // NETWORK & PORT UTILITIES
        // =========================================================================

        private string DetectLocalIp()
        {
            try
            {
                string candidate = "127.0.0.1";
                foreach (NetworkInterface ni in NetworkInterface.GetAllNetworkInterfaces())
                {
                    if (ni.OperationalStatus != OperationalStatus.Up) continue;
                    string desc = (ni.Name + " " + ni.Description).ToLowerInvariant();
                    if (desc.Contains("virtual") || desc.Contains("vmware") || desc.Contains("wsl") || desc.Contains("loopback"))
                        continue;

                    foreach (UnicastIPAddressInformation ip in ni.GetIPProperties().UnicastAddresses)
                    {
                        if (ip.Address.AddressFamily == AddressFamily.InterNetwork && !IPAddress.IsLoopback(ip.Address))
                        {
                            string addr = ip.Address.ToString();
                            if (addr.StartsWith("192.168.3.")) return addr;
                            candidate = addr;
                        }
                    }
                }
                return candidate;
            }
            catch
            {
                return "127.0.0.1";
            }
        }

        private bool IsPortListening(int port)
        {
            if (port <= 0) return false;
            try
            {
                IPGlobalProperties props = IPGlobalProperties.GetIPGlobalProperties();
                IPEndPoint[] endpoints = props.GetActiveTcpListeners();
                foreach (IPEndPoint ep in endpoints)
                {
                    if (ep.Port == port) return true;
                }
            }
            catch { }
            return false;
        }

        private void UpdateAllStatuses()
        {
            if (this.IsDisposed) return;

            foreach (ManagedService srv in services)
            {
                if (srv.IsBusy)
                {
                    srv.StatusBadge.Text = "🟡 " + (srv.BusyText ?? "PROCESANDO...");
                    srv.StatusBadge.BackColor = Color.FromArgb(254, 243, 199);
                    srv.StatusBadge.ForeColor = Color.FromArgb(180, 83, 9);
                    continue;
                }

                bool mainUp = IsPortListening(srv.MainPort);
                bool backUp = srv.BackendPort == 0 || IsPortListening(srv.BackendPort);

                if (mainUp && backUp)
                {
                    srv.StatusBadge.Text = string.Format("🟢 EN LÍNEA  (Puerto :{0} Activo)", srv.MainPort);
                    srv.StatusBadge.BackColor = Color.FromArgb(209, 250, 229);
                    srv.StatusBadge.ForeColor = Color.FromArgb(6, 95, 70);
                }
                else if (mainUp || (srv.BackendPort > 0 && IsPortListening(srv.BackendPort)))
                {
                    srv.StatusBadge.Text = string.Format("🟡 INICIANDO SERVICIOS (:{0})...", srv.MainPort);
                    srv.StatusBadge.BackColor = Color.FromArgb(254, 243, 199);
                    srv.StatusBadge.ForeColor = Color.FromArgb(180, 83, 9);
                }
                else
                {
                    srv.StatusBadge.Text = "🔴 DETENIDO";
                    srv.StatusBadge.BackColor = Color.FromArgb(254, 226, 226);
                    srv.StatusBadge.ForeColor = Color.FromArgb(153, 27, 27);
                }
            }

            if (lblProxyStatus != null && btnToggleProxy != null)
            {
                if (proxyBusy)
                {
                    lblProxyStatus.Text = "🟡 Proxy Nombres LAN (:80): PROCESANDO...";
                    lblProxyStatus.ForeColor = Color.FromArgb(180, 83, 9);
                    btnToggleProxy.Enabled = false;
                }
                else
                {
                    btnToggleProxy.Enabled = true;
                    bool proxyUp = IsPortListening(80);
                    if (proxyUp)
                    {
                        lblProxyStatus.Text = "🟢 Proxy Nombres LAN (:80) ACTIVO   •   http://pruebas.ccg   |   http://simce.ccg   |   http://portal.ccg   |   http://labdesk.ccg   |   http://qr.ccg";
                        lblProxyStatus.ForeColor = Color.FromArgb(6, 95, 70);
                        btnToggleProxy.Text = "⏹ Detener Proxy :80";
                        btnToggleProxy.BackColor = Color.FromArgb(220, 38, 38);
                    }
                    else
                    {
                        lblProxyStatus.Text = "⚪ Proxy Nombres LAN (:80) DETENIDO   •   Entra sin puertos (:3600/:3300) al activarlo";
                        lblProxyStatus.ForeColor = Color.FromArgb(71, 85, 105);
                        btnToggleProxy.Text = "▶ Activar Proxy :80";
                        btnToggleProxy.BackColor = Color.FromArgb(79, 70, 229);
                    }
                }
            }

            if (qrService != null && lblQrStatus != null && btnToggleQr != null)
            {
                if (qrService.IsBusy)
                {
                    lblQrStatus.Text = "🟡 QR Eventos (:3800): " + (qrService.BusyText ?? "PROCESANDO...");
                    lblQrStatus.ForeColor = Color.FromArgb(180, 83, 9);
                    btnToggleQr.Enabled = false;
                    if (btnUpdateQr != null) btnUpdateQr.Enabled = false;
                }
                else
                {
                    btnToggleQr.Enabled = true;
                    if (btnUpdateQr != null) btnUpdateQr.Enabled = true;
                    bool qrUp = IsPortListening(qrService.MainPort);
                    if (qrUp)
                    {
                        lblQrStatus.Text = string.Format("🟢 QR Eventos (:3800) ENCENDIDO   •   http://{0}:3800   |   http://qr.ccg   •   {1}", localIpAddress, qrService.LastCommit);
                        lblQrStatus.ForeColor = Color.FromArgb(6, 95, 70);
                        btnToggleQr.Text = "⏹ Apagar QR";
                        btnToggleQr.BackColor = Color.FromArgb(220, 38, 38);
                    }
                    else
                    {
                        lblQrStatus.Text = string.Format("🔴 QR Eventos (:3800) DETENIDO   •   Carpeta: {0}", qrService.FolderPath);
                        lblQrStatus.ForeColor = Color.FromArgb(153, 27, 27);
                        btnToggleQr.Text = "▶ Encender QR";
                        btnToggleQr.BackColor = Color.FromArgb(2, 132, 199);
                    }
                }
            }
        }

        private async Task FetchExistingTunnelUrlAsync()
        {
            ManagedService unified = services.Find(s => s.Id == "UNIFIED");
            if (unified == null || !IsPortListening(unified.MainPort)) return;

            await Task.Run(() =>
            {
                try
                {
                    ServicePointManager.ServerCertificateValidationCallback = delegate { return true; };
                    using (WebClient wc = new WebClient())
                    {
                        string url = wc.DownloadString(GAS_WEBHOOK_URL).Trim();
                        if (url.StartsWith("http", StringComparison.OrdinalIgnoreCase))
                        {
                            unified.TunnelUrl = url;
                            this.BeginInvoke((Action)(() =>
                            {
                                if (unified.TunnelLabel != null)
                                    unified.TunnelLabel.Text = url;
                            }));
                        }
                    }
                }
                catch { }
            });
        }

        // =========================================================================
        // START / STOP / UPDATE LOGIC
        // =========================================================================

        private async Task StartAllServicesAsync()
        {
            if (proxyEnabled)
            {
                await EnsureProxyStartedAsync();
            }
            foreach (ManagedService srv in GetAllManagedServices())
            {
                if (!IsPortListening(srv.MainPort) && !srv.IsBusy)
                {
                    await StartServiceAsync(srv);
                }
            }
        }

        private async Task StopAllServicesAsync()
        {
            await StopProxyAsync();
            foreach (ManagedService srv in GetAllManagedServices())
            {
                await StopServiceAsync(srv);
            }
        }

        private async Task ToggleQrAsync()
        {
            if (qrService == null || qrService.IsBusy) return;
            if (IsPortListening(qrService.MainPort))
            {
                await StopServiceAsync(qrService);
            }
            else
            {
                await StartServiceAsync(qrService);
            }
        }

        private bool AnyServiceRunning()
        {
            foreach (ManagedService srv in GetAllManagedServices())
            {
                if (IsPortListening(srv.MainPort)) return true;
            }
            return false;
        }

        private string ResolveProxyScriptPath()
        {
            ManagedService unified = services.Find(s => s.Id == "UNIFIED");
            if (unified != null && !string.IsNullOrEmpty(unified.FolderPath))
            {
                string cand1 = Path.Combine(unified.FolderPath, "server", "proxy80.js");
                if (File.Exists(cand1)) return cand1;
            }
            string cand2 = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "server", "proxy80.js");
            if (File.Exists(cand2)) return cand2;
            return null;
        }

        private bool IsCcgProxyHealthy()
        {
            try
            {
                HttpWebRequest req = (HttpWebRequest)WebRequest.Create("http://127.0.0.1/__ccg_proxy_health");
                req.Method = "GET";
                req.Timeout = 700;
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                using (StreamReader sr = new StreamReader(resp.GetResponseStream(), Encoding.UTF8))
                {
                    string body = sr.ReadToEnd();
                    return body.IndexOf("ccg-proxy", StringComparison.OrdinalIgnoreCase) >= 0;
                }
            }
            catch
            {
                return false;
            }
        }

        private void StopProxySync()
        {
            if (proxyProcess != null)
            {
                try
                {
                    if (!proxyProcess.HasExited)
                    {
                        RunSilentCommand("taskkill", "/F /T /PID " + proxyProcess.Id);
                    }
                }
                catch { }
                proxyProcess = null;
            }

            if (IsPortListening(80) && IsCcgProxyHealthy())
            {
                KillProcessByPort(80);
            }
        }

        private async Task StopProxyAsync()
        {
            if (proxyBusy) return;
            proxyBusy = true;
            UpdateAllStatuses();

            await Task.Run(() =>
            {
                StopProxySync();
                Thread.Sleep(300);
            });

            proxyBusy = false;
            UpdateAllStatuses();
            AppendLog(generalLogBox, "⏹ [PROXY :80] Proxy inverso de nombres LAN detenido.");
        }

        private async Task EnsureProxyStartedAsync()
        {
            if (proxyBusy) return;

            string scriptPath = ResolveProxyScriptPath();
            if (string.IsNullOrEmpty(scriptPath))
            {
                AppendLog(generalLogBox, "⚠️ [PROXY :80] No se encontró server\\proxy80.js. Actualiza Portal Unificado (UNIFIED) para habilitar nombres sin puerto.");
                return;
            }

            if (IsPortListening(80))
            {
                if (IsCcgProxyHealthy())
                {
                    return;
                }
                AppendLog(generalLogBox, "⚠️ [PROXY :80] El puerto 80 ya está ocupado por otro programa en este PC. Las apps seguirán accesibles por su puerto (:3600, :3300, :9000, :3000).");
                return;
            }

            proxyBusy = true;
            UpdateAllStatuses();

            await Task.Run(() =>
            {
                try
                {
                    ProcessStartInfo psi = new ProcessStartInfo
                    {
                        FileName = "node",
                        Arguments = "\"" + scriptPath + "\"",
                        WorkingDirectory = Path.GetDirectoryName(scriptPath),
                        UseShellExecute = false,
                        CreateNoWindow = true,
                        RedirectStandardOutput = true,
                        RedirectStandardError = true,
                        StandardOutputEncoding = Encoding.UTF8,
                        StandardErrorEncoding = Encoding.UTF8
                    };
                    psi.EnvironmentVariables["CCG_CONFIG_PATH"] = configFilePath;

                    Process proc = new Process { StartInfo = psi, EnableRaisingEvents = true };
                    proc.OutputDataReceived += (s, e) => { if (e.Data != null) AppendLog(generalLogBox, e.Data); };
                    proc.ErrorDataReceived += (s, e) => { if (e.Data != null) AppendLog(generalLogBox, e.Data); };

                    proc.Start();
                    proc.BeginOutputReadLine();
                    proc.BeginErrorReadLine();
                    proxyProcess = proc;

                    for (int i = 0; i < 10; i++)
                    {
                        Thread.Sleep(300);
                        if (IsPortListening(80) || proc.HasExited) break;
                    }
                }
                catch (Exception ex)
                {
                    AppendLog(generalLogBox, "❌ [PROXY :80] No se pudo iniciar: " + ex.Message);
                }
            });

            proxyBusy = false;
            UpdateAllStatuses();
        }

        private async Task ToggleProxyAsync()
        {
            if (proxyBusy) return;
            if (IsPortListening(80))
            {
                if (!IsCcgProxyHealthy())
                {
                    MessageBox.Show(
                        "El puerto 80 está siendo usado por otro programa externo a CCG en este equipo.\nCiérralo antes de activar el Proxy de Nombres CCG.",
                        "Puerto 80 ocupado",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Warning
                    );
                    return;
                }
                proxyEnabled = false;
                SaveConfig();
                await StopProxyAsync();
            }
            else
            {
                proxyEnabled = true;
                SaveConfig();
                await EnsureProxyStartedAsync();
            }
        }

        private void ShowUniFiGuideDialog()
        {
            string dnsBlock = string.Format(
                "IP Servidor (Fixed IP en UniFi): {0}\r\n" +
                "Registros DNS en UniFi UDM Pro (Settings > Policy Table / Routing > DNS):\r\n" +
                "  • pruebas.<tu-sufijo>  ->  {0}   (Pruebas CCG :3600)\r\n" +
                "  • simce.<tu-sufijo>    ->  {0}   (Ensayos SIMCE :3300)\r\n" +
                "  • portal.<tu-sufijo>   ->  {0}   (Portal Unificado :9000)\r\n" +
                "  • labdesk.<tu-sufijo>  ->  {0}   (LabDesk :3000)\r\n" +
                "  • qr.<tu-sufijo>       ->  {0}   (QR Eventos :3800)\r\n\r\n" +
                "Ejemplo si pones Domain Name = 'ccg' en DHCP de tu red UniFi:\r\n" +
                "  pruebas.ccg  -> {0}  (también resuelve 'http://pruebas')\r\n" +
                "  simce.ccg    -> {0}  (también resuelve 'http://simce')\r\n" +
                "  portal.ccg   -> {0}  (también resuelve 'http://portal')\r\n" +
                "  labdesk.ccg  -> {0}  (también resuelve 'http://labdesk')\r\n" +
                "  qr.ccg       -> {0}  (también resuelve 'http://qr')",
                localIpAddress
            );

            Form dlg = new Form
            {
                Text = "Guía Rápida UniFi UDM Pro + Nombres sin Puerto (:80)",
                Size = new Size(650, 440),
                StartPosition = FormStartPosition.CenterParent,
                FormBorderStyle = FormBorderStyle.FixedDialog,
                MaximizeBox = false,
                MinimizeBox = false,
                BackColor = Color.White,
                Font = new Font("Segoe UI", 9F, FontStyle.Regular)
            };

            Label lblIntro = new Label
            {
                Text = "El Proxy Web (:80) enruta automáticamente cada nombre a su plataforma interna sin tener que escribir puertos (:3600, :3300, etc.).\n" +
                       "Configura estos pasos 1 sola vez en tu UniFi UDM Pro para que toda la red resuelva los nombres:",
                Location = new Point(16, 14),
                Size = new Size(602, 42),
                ForeColor = Color.FromArgb(30, 41, 59)
            };

            TextBox txtInfo = new TextBox
            {
                Multiline = true,
                ReadOnly = true,
                ScrollBars = ScrollBars.Vertical,
                Font = new Font("Consolas", 9F, FontStyle.Regular),
                BackColor = Color.FromArgb(248, 250, 252),
                Location = new Point(16, 62),
                Size = new Size(602, 260),
                Text = dnsBlock + "\r\n\r\n" +
                       "Pasos en UniFi Network (UDM Pro):\r\n" +
                       "1. Client Devices > Selecciona este servidor > Settings > Fixed IP: " + localIpAddress + "\r\n" +
                       "2. Settings > Networks > [Tu Red] > Manual > DHCP > Domain Name: ccg  (evita usar .local)\r\n" +
                       "3. Settings > Routing / Policy Table > DNS > Create DNS Record (Tipo A) para cada nombre.\r\n" +
                       "   (Nota: asegúrate que DHCP DNS Server de la red esté en Auto apuntando al UDM Pro).\r\n" +
                       "4. Si quieres agregar nombres personalizados extra, agrégalos en ccg_servers_config.ini:\r\n" +
                       "   PROXY_PRUEBAS_HOSTS=pruebas.ccg,pruebas,evaluaciones"
            };

            Button btnCopy = CreateStyledButton("📋 Copiar datos DNS", Color.FromArgb(37, 99, 235), Color.White, 160, 32);
            btnCopy.Location = new Point(16, 336);
            btnCopy.Click += (s, e) =>
            {
                Clipboard.SetText(dnsBlock);
                MessageBox.Show("Resumen DNS copiado al portapapeles.", "Copiado", MessageBoxButtons.OK, MessageBoxIcon.Information);
            };

            Button btnClose = CreateStyledButton("Cerrar", Color.FromArgb(71, 85, 105), Color.White, 100, 32);
            btnClose.Location = new Point(518, 336);
            btnClose.Click += (s, e) => dlg.Close();

            dlg.Controls.Add(lblIntro);
            dlg.Controls.Add(txtInfo);
            dlg.Controls.Add(btnCopy);
            dlg.Controls.Add(btnClose);
            dlg.ShowDialog(this);
        }

        private async Task UpdateAllServicesAsync()
        {
            tabLogs.SelectedIndex = 0;
            AppendLog(generalLogBox, "======================================================================");
            AppendLog(generalLogBox, "[ACTUALIZACIÓN GLOBAL] Iniciando actualización secuencial de las plataformas...");
            AppendLog(generalLogBox, "======================================================================");

            foreach (ManagedService srv in GetAllManagedServices())
            {
                await UpdateServiceAsync(srv);
            }

            AppendLog(generalLogBox, "🎉 [ACTUALIZACIÓN GLOBAL FINALIZADA] Todas las plataformas están al día y en línea.");
        }

        private bool ResolveServiceExecution(ManagedService srv, out string workingDir, out string fullScriptPath)
        {
            workingDir = srv.FolderPath;
            fullScriptPath = Path.Combine(srv.FolderPath, srv.EntryScript);

            if (File.Exists(fullScriptPath))
            {
                if (srv.Id == "LABDESK" && Directory.Exists(Path.Combine(srv.FolderPath, "server")))
                {
                    workingDir = Path.Combine(srv.FolderPath, "server");
                }
                return true;
            }

            if (srv.Id == "LABDESK")
            {
                string cand1 = Path.Combine(srv.FolderPath, "server", "src", "index.js");
                if (File.Exists(cand1))
                {
                    workingDir = Path.Combine(srv.FolderPath, "server");
                    fullScriptPath = cand1;
                    return true;
                }
                string cand2 = Path.Combine(srv.FolderPath, "src", "index.js");
                if (File.Exists(cand2))
                {
                    workingDir = srv.FolderPath;
                    fullScriptPath = cand2;
                    return true;
                }
            }

            return false;
        }

        private async Task StartServiceAsync(ManagedService srv)
        {
            if (srv.IsBusy) return;

            if (!Directory.Exists(srv.FolderPath))
            {
                if (!string.IsNullOrEmpty(srv.RepoUrl))
                {
                    AppendLog(generalLogBox, string.Format("[AVISO] La carpeta de {0} no existe en '{1}'. Iniciando clonación e instalación automática desde GitHub...", srv.Id, srv.FolderPath));
                    await UpdateServiceAsync(srv);
                    return;
                }
                else
                {
                    AppendLog(generalLogBox, string.Format("❌ [ERROR] La carpeta de {0} no existe en '{1}'.", srv.Id, srv.FolderPath));
                    MessageBox.Show(
                        string.Format("La carpeta de {0} no existe en:\n{1}\n\nSelecciona la carpeta correcta con el botón '📁 Ruta'.", srv.Title, srv.FolderPath),
                        "Carpeta no encontrada",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Warning
                    );
                    return;
                }
            }

            string workingDir;
            string entryFull;
            if (!ResolveServiceExecution(srv, out workingDir, out entryFull))
            {
                MessageBox.Show(
                    string.Format("No se encontró el archivo '{0}' en:\n{1}\n\nVerifica la ruta con el botón '📁 Ruta' o presiona 'Actualizar' para instalar dependencias.", srv.EntryScript, srv.FolderPath),
                    "Archivo no encontrado",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Warning
                );
                return;
            }

            srv.IsBusy = true;
            srv.BusyText = "ARRANCANDO SERVIDOR...";
            UpdateAllStatuses();

            AppendLog(generalLogBox, string.Format("▶ Iniciando {0} en puerto :{1}...", srv.Title, srv.MainPort));
            AppendLog(srv.LogBox, string.Format("================ INICIANDO {0} (:{1}) ================", srv.Title, srv.MainPort));

            await Task.Run(() =>
            {
                try
                {
                    // Liberar puerto antes de arrancar para asegurar que no queden procesos huérfanos
                    KillProcessByPort(srv.MainPort);
                    if (srv.BackendPort > 0)
                    {
                        KillProcessByPort(srv.BackendPort);
                    }
                    Thread.Sleep(300);

                    // Ensure PRUEBAS has isolated port 3601 in backend/.env
                    if (srv.Id == "PRUEBAS")
                    {
                        EnsurePruebasEnv(srv.FolderPath);
                    }

                    ProcessStartInfo psi = new ProcessStartInfo
                    {
                        FileName = "node",
                        Arguments = "\"" + entryFull + "\"",
                        WorkingDirectory = workingDir,
                        UseShellExecute = false,
                        CreateNoWindow = true,
                        RedirectStandardOutput = true,
                        RedirectStandardError = true,
                        StandardOutputEncoding = Encoding.UTF8,
                        StandardErrorEncoding = Encoding.UTF8
                    };

                    psi.EnvironmentVariables["PORT"] = srv.MainPort.ToString();
                    if (srv.Id == "PRUEBAS")
                    {
                        psi.EnvironmentVariables["APP_MODE"] = "PRUEBAS";
                    }
                    if (srv.BackendPort > 0)
                    {
                        psi.EnvironmentVariables["BACKEND_PORT"] = srv.BackendPort.ToString();
                        psi.EnvironmentVariables["API_INTERNAL_URL"] = "http://127.0.0.1:" + srv.BackendPort.ToString();
                    }

                    Process proc = new Process { StartInfo = psi, EnableRaisingEvents = true };
                    proc.OutputDataReceived += (s, e) =>
                    {
                        if (e.Data != null)
                        {
                            AppendLog(srv.LogBox, e.Data);
                            CheckForTunnelUrl(srv, e.Data);
                        }
                    };
                    proc.ErrorDataReceived += (s, e) =>
                    {
                        if (e.Data != null)
                        {
                            AppendLog(srv.LogBox, "[ERR] " + e.Data);
                            CheckForTunnelUrl(srv, e.Data);
                        }
                    };

                    proc.Start();
                    proc.BeginOutputReadLine();
                    proc.BeginErrorReadLine();
                    srv.ActiveProcess = proc;

                    // Wait up to 6 seconds for port to come up
                    for (int i = 0; i < 12; i++)
                    {
                        Thread.Sleep(500);
                        if (IsPortListening(srv.MainPort)) break;
                    }
                }
                catch (Exception ex)
                {
                    AppendLog(generalLogBox, string.Format("❌ [ERROR] Falló inicio de {0}: {1}", srv.Title, ex.Message));
                }
            });

            srv.IsBusy = false;
            UpdateAllStatuses();

            if (proxyEnabled && !IsPortListening(80))
            {
                await EnsureProxyStartedAsync();
            }
        }

        private void CheckForTunnelUrl(ManagedService srv, string line)
        {
            if (srv.Id != "UNIFIED" || string.IsNullOrEmpty(line)) return;
            Match m = Regex.Match(line, @"https://[a-zA-Z0-9-]+\.trycloudflare\.com");
            if (m.Success)
            {
                string url = m.Value;
                srv.TunnelUrl = url;
                if (this.IsHandleCreated)
                {
                    this.BeginInvoke((Action)(() =>
                    {
                        if (srv.TunnelLabel != null)
                            srv.TunnelLabel.Text = url;
                        AppendLog(generalLogBox, "☁️ [TÚNEL CLOUDFLARE ACTIVO] " + url);
                    }));
                }
            }
        }

        private async Task StopServiceAsync(ManagedService srv)
        {
            srv.IsBusy = true;
            srv.BusyText = "DETENIENDO...";
            UpdateAllStatuses();

            AppendLog(generalLogBox, string.Format("⏹ Deteniendo {0} (Liberando puerto :{1})...", srv.Title, srv.MainPort));

            await Task.Run(() =>
            {
                KillServiceProcesses(srv);
                Thread.Sleep(600);
            });

            srv.IsBusy = false;
            UpdateAllStatuses();
            AppendLog(generalLogBox, string.Format("✔ {0} detenido correctamente.", srv.Title));
        }

        private void KillServiceProcesses(ManagedService srv)
        {
            // 1. Kill tracked process tree
            if (srv.ActiveProcess != null)
            {
                try
                {
                    if (!srv.ActiveProcess.HasExited)
                    {
                        RunSilentCommand("taskkill", "/F /T /PID " + srv.ActiveProcess.Id);
                    }
                }
                catch { }
                srv.ActiveProcess = null;
            }

            // 2. Kill any process listening on MainPort or BackendPort (exclusively!)
            KillProcessByPort(srv.MainPort);
            if (srv.BackendPort > 0)
            {
                KillProcessByPort(srv.BackendPort);
            }
        }

        private void KillProcessByPort(int port)
        {
            if (port <= 0) return;
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo
                {
                    FileName = "netstat",
                    Arguments = "-ano -p tcp",
                    UseShellExecute = false,
                    CreateNoWindow = true,
                    RedirectStandardOutput = true
                };
                using (Process p = Process.Start(psi))
                {
                    string output = p.StandardOutput.ReadToEnd();
                    p.WaitForExit(3000);

                    string[] lines = output.Split(new char[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries);
                    string portToken = ":" + port.ToString() + " ";
                    HashSet<int> pids = new HashSet<int>();

                    foreach (string line in lines)
                    {
                        if (line.IndexOf("LISTENING", StringComparison.OrdinalIgnoreCase) >= 0 && line.Contains(portToken))
                        {
                            string[] parts = line.Trim().Split(new char[] { ' ', '\t' }, StringSplitOptions.RemoveEmptyEntries);
                            if (parts.Length >= 5)
                            {
                                int pid;
                                if (int.TryParse(parts[parts.Length - 1], out pid) && pid > 4 && pid != Process.GetCurrentProcess().Id)
                                {
                                    pids.Add(pid);
                                }
                            }
                        }
                    }

                    foreach (int pid in pids)
                    {
                        RunSilentCommand("taskkill", "/F /T /PID " + pid);
                    }
                }
            }
            catch { }
        }

        private async Task UpdateServiceAsync(ManagedService srv)
        {
            if (srv.IsBusy) return;

            tabLogs.SelectedIndex = 0; // Focus general update log tab
            srv.IsBusy = true;
            srv.BusyText = "ACTUALIZANDO DESDE GITHUB...";
            UpdateAllStatuses();

            AppendLog(generalLogBox, "----------------------------------------------------------------------");
            AppendLog(generalLogBox, string.Format("⬇️ [INICIANDO ACTUALIZACIÓN] {0}", srv.Title));
            AppendLog(generalLogBox, string.Format("   Carpeta destino: {0}", srv.FolderPath));
            AppendLog(generalLogBox, "----------------------------------------------------------------------");

            bool backupOk = true;
            bool gitOk = true;
            bool buildOk = true;
            string backupSummary = "";
            string syncedBranch = !string.IsNullOrEmpty(srv.GitBranch) ? srv.GitBranch : (srv.Id == "PRUEBAS" ? "pruebas-ccg" : "main");

            await Task.Run(() =>
            {
                try
                {
                    // 1. Stop service ports cleanly
                    srv.BusyText = "DETENIENDO PUERTOS...";
                    this.BeginInvoke((Action)UpdateAllStatuses);
                    AppendLog(generalLogBox, string.Format("[1/5] Deteniendo procesos previos en puerto :{0}...", srv.MainPort));
                    KillServiceProcesses(srv);
                    if (srv.Id == "UNIFIED")
                    {
                        StopProxySync();
                    }
                    Thread.Sleep(500);

                    // 2. Backup database before any Git / migration changes
                    srv.BusyText = "RESPALDANDO BASE DE DATOS...";
                    this.BeginInvoke((Action)UpdateAllStatuses);
                    backupOk = BackupServiceDatabase(srv, out backupSummary);
                    if (!backupOk)
                    {
                        gitOk = false;
                        AppendLog(generalLogBox, string.Format("❌ [ACTUALIZACIÓN CANCELADA] Se detuvo la actualización de {0} porque falló el respaldo de BD. No se ejecutó git ni migraciones.", srv.Title));
                        return;
                    }

                    // 3. Clone or Pull Git Repository
                    srv.BusyText = "DESCARGANDO GITHUB (GIT PULL)...";
                    this.BeginInvoke((Action)UpdateAllStatuses);

                    string targetBranch = syncedBranch;
                    string gitBin = ResolveGitExecutable();
                    if (gitBin != "git")
                    {
                        AppendLog(generalLogBox, string.Format("   [MOTOR GIT DETECTADO]: {0}", gitBin));
                    }

                    if (!Directory.Exists(srv.FolderPath) || !Directory.Exists(Path.Combine(srv.FolderPath, ".git")))
                    {
                        if (!string.IsNullOrEmpty(srv.RepoUrl))
                        {
                            bool hasExistingFiles = Directory.Exists(srv.FolderPath) && Directory.GetFileSystemEntries(srv.FolderPath).Length > 0;
                            RunCommandWithLogs(gitBin, "config --global http.sslVerify false", AppDomain.CurrentDomain.BaseDirectory, generalLogBox);

                            if (hasExistingFiles)
                            {
                                AppendLog(generalLogBox, string.Format("[3/5] Carpeta existente sin .git detectada. Vinculando con GitHub (rama {0})...", targetBranch));
                                RunCommandWithLogs(gitBin, "init", srv.FolderPath, generalLogBox);
                                int setUrlCode = RunCommandWithLogs(gitBin, string.Format("remote set-url origin \"{0}\"", srv.RepoUrl), srv.FolderPath, generalLogBox);
                                if (setUrlCode != 0)
                                {
                                    RunCommandWithLogs(gitBin, string.Format("remote add origin \"{0}\"", srv.RepoUrl), srv.FolderPath, generalLogBox);
                                }
                                RunCommandWithLogs(gitBin, "config http.sslVerify false", srv.FolderPath, generalLogBox);
                                RunCommandWithLogs(gitBin, "config remote.origin.fetch \"+refs/heads/*:refs/remotes/origin/*\"", srv.FolderPath, generalLogBox);
                                string fetchRefspec = string.Format("fetch origin +refs/heads/{0}:refs/remotes/origin/{0}", targetBranch);
                                int fetchCode = RunCommandWithLogs(gitBin, fetchRefspec, srv.FolderPath, generalLogBox);
                                if (fetchCode == 0)
                                {
                                    UnlockManagerExeBeforeGit(srv.FolderPath);
                                    int checkoutCode = RunCommandWithLogs(gitBin, string.Format("checkout -B {0} -f origin/{0}", targetBranch), srv.FolderPath, generalLogBox);
                                    int resetCode = RunCommandWithLogs(gitBin, string.Format("reset --hard origin/{0}", targetBranch), srv.FolderPath, generalLogBox);
                                    gitOk = (checkoutCode == 0 && resetCode == 0);
                                }
                                else
                                {
                                    gitOk = false;
                                }
                            }
                            else
                            {
                                AppendLog(generalLogBox, string.Format("[3/5] Carpeta no inicializada con Git. Clonando repositorio (rama {0})...", targetBranch));
                                string parentDir = Path.GetDirectoryName(srv.FolderPath);
                                if (string.IsNullOrEmpty(parentDir)) parentDir = AppDomain.CurrentDomain.BaseDirectory;
                                Directory.CreateDirectory(parentDir);
                                string cloneArgs = string.Format("clone -b {0} \"{1}\" \"{2}\"", targetBranch, srv.RepoUrl, srv.FolderPath);
                                int cloneCode = RunCommandWithLogs(gitBin, cloneArgs, parentDir, generalLogBox);
                                gitOk = (cloneCode == 0);
                            }
                        }
                        else
                        {
                            AppendLog(generalLogBox, string.Format("[3/5] Verificando instalación local de {0}...", srv.Title));
                        }
                    }
                    else
                    {
                        AppendLog(generalLogBox, string.Format("[3/5] Descargando últimos cambios desde GitHub (origin/{0})...", targetBranch));
                        UnlockManagerExeBeforeGit(srv.FolderPath);
                        RunCommandWithLogs(gitBin, "config http.sslVerify false", srv.FolderPath, generalLogBox);
                        if (!string.IsNullOrEmpty(srv.RepoUrl))
                        {
                            int setUrlCode = RunCommandWithLogs(gitBin, string.Format("remote set-url origin \"{0}\"", srv.RepoUrl), srv.FolderPath, generalLogBox);
                            if (setUrlCode != 0)
                            {
                                RunCommandWithLogs(gitBin, string.Format("remote add origin \"{0}\"", srv.RepoUrl), srv.FolderPath, generalLogBox);
                            }
                        }
                        RunCommandWithLogs(gitBin, "config remote.origin.fetch \"+refs/heads/*:refs/remotes/origin/*\"", srv.FolderPath, generalLogBox);
                        string fetchRefspec = string.Format("fetch origin +refs/heads/{0}:refs/remotes/origin/{0}", targetBranch);
                        int fetchCode = RunCommandWithLogs(gitBin, fetchRefspec, srv.FolderPath, generalLogBox);
                        if (fetchCode != 0)
                        {
                            AppendLog(generalLogBox, string.Format("❌ [ERROR GIT FETCH] No se pudo descargar origin/{0} (código {1}).", targetBranch, fetchCode));
                            gitOk = false;
                        }
                        else
                        {
                            int checkoutCode = RunCommandWithLogs(gitBin, string.Format("checkout -B {0} origin/{0}", targetBranch), srv.FolderPath, generalLogBox);
                            int resetCode = RunCommandWithLogs(gitBin, string.Format("reset --hard origin/{0}", targetBranch), srv.FolderPath, generalLogBox);
                            if (checkoutCode != 0 || resetCode != 0)
                            {
                                UnlockManagerExeBeforeGit(srv.FolderPath);
                                checkoutCode = RunCommandWithLogs(gitBin, string.Format("checkout -B {0} -f origin/{0}", targetBranch), srv.FolderPath, generalLogBox);
                                resetCode = RunCommandWithLogs(gitBin, string.Format("reset --hard origin/{0}", targetBranch), srv.FolderPath, generalLogBox);
                            }
                            if (checkoutCode != 0 || resetCode != 0)
                            {
                                AppendLog(generalLogBox, string.Format("❌ [ERROR GIT RESET] No se pudo sincronizar con origin/{0}.", targetBranch));
                                gitOk = false;
                            }
                        }
                    }

                    // Recargar ícono del Gestor desde disco si se actualizó app.ico
                    this.BeginInvoke((Action)(() => ReloadAppIcon(srv.FolderPath)));

                    // 4. Build & Sync dependencies according to project type
                    if (srv.Id == "QR")
                    {
                        srv.BusyText = "VERIFICANDO QR EVENTOS...";
                        this.BeginInvoke((Action)UpdateAllStatuses);
                        AppendLog(generalLogBox, "[4/5] QR Eventos usa Node.js puro (sin dependencias externas).");
                        AppendLog(generalLogBox, "[5/5] Listo para iniciar en puerto :3800.");
                    }
                    else if (srv.Id == "LABDESK")
                    {
                        srv.BusyText = "INSTALANDO DEPENDENCIAS LABDESK...";
                        this.BeginInvoke((Action)UpdateAllStatuses);

                        string serverDir = Directory.Exists(Path.Combine(srv.FolderPath, "server")) ? Path.Combine(srv.FolderPath, "server") : srv.FolderPath;

                        AppendLog(generalLogBox, "[4/5] Verificando entorno LabDesk...");
                        AppendLog(generalLogBox, "[5/5] Instalando dependencias npm en servidor LabDesk...");
                        RunCommandWithLogs("cmd.exe", "/c npm install --no-audit", serverDir, generalLogBox);
                    }
                    else if (srv.IsNextJs)
                    {
                        if (srv.Id == "PRUEBAS")
                        {
                            EnsurePruebasEnv(srv.FolderPath);
                        }

                        string backendDir = Path.Combine(srv.FolderPath, "backend");
                        string frontendDir = Path.Combine(srv.FolderPath, "frontend");

                        srv.BusyText = "SINCRONIZANDO BASE DE DATOS...";
                        this.BeginInvoke((Action)UpdateAllStatuses);
                        AppendLog(generalLogBox, "[4/5] Sincronizando esquema SQLite con Prisma...");

                        if (!Directory.Exists(Path.Combine(backendDir, "node_modules")))
                        {
                            AppendLog(generalLogBox, "      Instalando dependencias de backend...");
                            RunCommandWithLogs("cmd.exe", "/c npm install --no-audit", backendDir, generalLogBox);
                        }

                        string prismaJs = Path.Combine(backendDir, "node_modules", "prisma", "build", "index.js");
                        if (File.Exists(prismaJs))
                        {
                            RunCommandWithLogs("node", "\"" + prismaJs + "\" db push --accept-data-loss", backendDir, generalLogBox);
                            RunCommandWithLogs("node", "\"" + prismaJs + "\" generate", backendDir, generalLogBox);
                        }

                        srv.BusyText = "COMPILANDO NEXT.JS (BUILD)...";
                        this.BeginInvoke((Action)UpdateAllStatuses);
                        AppendLog(generalLogBox, string.Format("[5/5] Compilando Frontend Next.js para producción (Puerto :{0})...", srv.MainPort));

                        if (!Directory.Exists(Path.Combine(frontendDir, "node_modules", "qrcode")))
                        {
                            AppendLog(generalLogBox, "      Instalando paquetes de frontend...");
                            RunCommandWithLogs("cmd.exe", "/c npm install --no-audit", frontendDir, generalLogBox);
                        }

                        string nextBin = Path.Combine(frontendDir, "node_modules", "next", "dist", "bin", "next");
                        Dictionary<string, string> buildEnv = new Dictionary<string, string>
                        {
                            { "PORT", srv.MainPort.ToString() },
                            { "BACKEND_PORT", srv.BackendPort.ToString() },
                            { "API_INTERNAL_URL", "http://127.0.0.1:" + srv.BackendPort.ToString() },
                            { "NEXT_TELEMETRY_DISABLED", "1" }
                        };
                        if (srv.Id == "PRUEBAS")
                        {
                            buildEnv["APP_MODE"] = "PRUEBAS";
                        }

                        int buildCode = RunCommandWithLogs("node", "\"" + nextBin + "\" build", frontendDir, generalLogBox, buildEnv);
                        if (buildCode != 0)
                        {
                            AppendLog(generalLogBox, "[AVISO] Reintentando tras verificar npm install...");
                            RunCommandWithLogs("cmd.exe", "/c npm install --no-audit", frontendDir, generalLogBox);
                            buildCode = RunCommandWithLogs("node", "\"" + nextBin + "\" build", frontendDir, generalLogBox, buildEnv);
                        }
                        buildOk = (buildCode == 0);
                    }
                    else
                    {
                        // UNIFIED PLATFORM
                        srv.BusyText = "ACTUALIZANDO MÓDULOS Y DB...";
                        this.BeginInvoke((Action)UpdateAllStatuses);
                        AppendLog(generalLogBox, "[4/5] Verificando dependencias npm en UNIFIED PLATAFORM...");
                        RunCommandWithLogs("cmd.exe", "/c npm install --no-audit", srv.FolderPath, generalLogBox);

                        string initDb = Path.Combine(srv.FolderPath, "server", "db", "init_db.js");
                        if (File.Exists(initDb))
                        {
                            AppendLog(generalLogBox, "[5/5] Inicializando/verificando esquema de base de datos...");
                            RunCommandWithLogs("node", "\"" + initDb + "\"", srv.FolderPath, generalLogBox);
                        }

                        string genCurriculo = Path.Combine(srv.FolderPath, "scripts", "generate_curriculo_rich.js");
                        if (File.Exists(genCurriculo))
                        {
                            AppendLog(generalLogBox, "      Sincronizando catálogo oficial MINEDUC (118 planes y unidades temáticas)...");
                            RunCommandWithLogs("node", "\"" + genCurriculo + "\"", srv.FolderPath, generalLogBox);
                        }
                    }
                }
                catch (Exception ex)
                {
                    gitOk = false;
                    AppendLog(generalLogBox, "❌ [ERROR EN ACTUALIZACIÓN]: " + ex.Message);
                }
            });

            RefreshGitCommit(srv);
            srv.IsBusy = false;
            UpdateAllStatuses();

            // Restart server automatically after update only if folder and entry script exist
            string postWorkingDir;
            string postEntryFull;
            if (Directory.Exists(srv.FolderPath) && ResolveServiceExecution(srv, out postWorkingDir, out postEntryFull))
            {
                await StartServiceAsync(srv);
                if (!backupOk)
                {
                    AppendLog(generalLogBox, string.Format("❌ [ACTUALIZACIÓN CANCELADA] {0} no se actualizó por error en el respaldo de BD. El servicio fue reiniciado sin cambios.", srv.Title));
                }
                else if (gitOk && buildOk)
                {
                    AppendLog(generalLogBox, string.Format("✅ [ÉXITO] {0} actualizado (rama {1}) y en línea en http://{2}:{3}", srv.Title, syncedBranch, localIpAddress, srv.MainPort));
                }
                else
                {
                    AppendLog(generalLogBox, string.Format("❌ [ACTUALIZACIÓN INCOMPLETA] {0} tuvo errores durante {1}. Revisa el registro arriba.", srv.Title, !gitOk ? "la descarga de GitHub" : "la compilación Next.js"));
                }
            }
            else
            {
                AppendLog(generalLogBox, string.Format("⚠️ [AVISO] {0} fue actualizado pero no se encontró el script de inicio para arrancarlo automáticamente.", srv.Title));
            }
        }

        // =========================================================================
        // DATABASE BACKUP HELPERS
        // =========================================================================

        private void OpenBackupsFolder()
        {
            try
            {
                Directory.CreateDirectory(backupRootDir);
                Process.Start(new ProcessStartInfo("explorer.exe", "\"" + backupRootDir + "\"") { UseShellExecute = true });
            }
            catch (Exception ex)
            {
                AppendLog(generalLogBox, "❌ [BACKUP] No se pudo abrir la carpeta de respaldos: " + ex.Message);
            }
        }

        private List<string> ResolveServiceDbFiles(ManagedService srv)
        {
            List<string> results = new List<string>();
            if (srv == null || string.IsNullOrEmpty(srv.FolderPath) || !Directory.Exists(srv.FolderPath))
            {
                return results;
            }

            List<string> candidates = new List<string>();
            HashSet<string> seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

            if (string.Equals(srv.Id, "UNIFIED", StringComparison.OrdinalIgnoreCase))
            {
                candidates.Add(Path.Combine(srv.FolderPath, "server", "db", "colegio.db"));
            }
            else if (string.Equals(srv.Id, "SIMCE", StringComparison.OrdinalIgnoreCase) || string.Equals(srv.Id, "PRUEBAS", StringComparison.OrdinalIgnoreCase))
            {
                string backendDir = Path.Combine(srv.FolderPath, "backend");
                string envPath = Path.Combine(backendDir, ".env");
                if (File.Exists(envPath))
                {
                    try
                    {
                        string[] lines = File.ReadAllLines(envPath, Encoding.UTF8);
                        foreach (string rawLine in lines)
                        {
                            string line = rawLine.Trim();
                            if (string.IsNullOrEmpty(line) || line.StartsWith("#")) continue;
                            if (line.StartsWith("DATABASE_URL=", StringComparison.OrdinalIgnoreCase))
                            {
                                string urlVal = line.Substring("DATABASE_URL=".Length).Trim();
                                if ((urlVal.StartsWith("\"") && urlVal.EndsWith("\"")) || (urlVal.StartsWith("'") && urlVal.EndsWith("'")))
                                {
                                    if (urlVal.Length >= 2) urlVal = urlVal.Substring(1, urlVal.Length - 2).Trim();
                                }
                                int qIdx = urlVal.IndexOf('?');
                                if (qIdx >= 0) urlVal = urlVal.Substring(0, qIdx);
                                if (urlVal.StartsWith("file:", StringComparison.OrdinalIgnoreCase))
                                {
                                    urlVal = urlVal.Substring(5).Replace('/', '\\');
                                    if (Path.IsPathRooted(urlVal))
                                    {
                                        candidates.Add(urlVal);
                                    }
                                    else
                                    {
                                        candidates.Add(Path.Combine(backendDir, "prisma", urlVal));
                                        candidates.Add(Path.Combine(backendDir, urlVal));
                                    }
                                }
                                break;
                            }
                        }
                    }
                    catch { }
                }
                candidates.Add(Path.Combine(backendDir, "prisma", "simce.db"));
            }
            else if (string.Equals(srv.Id, "LABDESK", StringComparison.OrdinalIgnoreCase))
            {
                string serverDb = Path.Combine(srv.FolderPath, "server", "labdesk.db");
                if (File.Exists(serverDb))
                {
                    candidates.Add(serverDb);
                }
                else
                {
                    candidates.Add(Path.Combine(srv.FolderPath, "labdesk.db"));
                }
            }
            else if (string.Equals(srv.Id, "QR", StringComparison.OrdinalIgnoreCase))
            {
                candidates.Add(Path.Combine(srv.FolderPath, "data", "db.json"));
            }

            List<string> existing = new List<string>();
            bool hasNonEmpty = false;
            foreach (string cand in candidates)
            {
                if (string.IsNullOrEmpty(cand)) continue;
                try
                {
                    string full = Path.GetFullPath(cand);
                    if (File.Exists(full) && seen.Add(full))
                    {
                        existing.Add(full);
                        if (new FileInfo(full).Length > 0)
                        {
                            hasNonEmpty = true;
                        }
                    }
                }
                catch { }
            }

            foreach (string path in existing)
            {
                if (hasNonEmpty)
                {
                    try
                    {
                        if (new FileInfo(path).Length == 0) continue;
                    }
                    catch { }
                }
                results.Add(path);
            }

            return results;
        }

        private string GetShortGitCommitSync(string folderPath)
        {
            try
            {
                if (string.IsNullOrEmpty(folderPath) || !Directory.Exists(Path.Combine(folderPath, ".git")))
                {
                    return "nogit";
                }
                string gitBin = ResolveGitExecutable();
                ProcessStartInfo psi = new ProcessStartInfo
                {
                    FileName = gitBin,
                    Arguments = "rev-parse --short HEAD",
                    WorkingDirectory = folderPath,
                    UseShellExecute = false,
                    CreateNoWindow = true,
                    RedirectStandardOutput = true,
                    StandardOutputEncoding = Encoding.UTF8
                };
                using (Process p = Process.Start(psi))
                {
                    string output = p.StandardOutput.ReadToEnd().Trim();
                    p.WaitForExit(2000);
                    string cleaned = Regex.Replace(output, "[^a-zA-Z0-9_-]", "");
                    if (!string.IsNullOrEmpty(cleaned))
                    {
                        return cleaned;
                    }
                }
            }
            catch { }
            return "nogit";
        }

        private bool CopyFileWithVerification(string srcPath, string dstPath, out long copiedBytes, out string errorMsg)
        {
            copiedBytes = 0;
            errorMsg = null;
            for (int attempt = 1; attempt <= 3; attempt++)
            {
                try
                {
                    FileInfo srcInfo = new FileInfo(srcPath);
                    if (!srcInfo.Exists)
                    {
                        errorMsg = "El archivo de origen no existe.";
                        return false;
                    }
                    File.Copy(srcPath, dstPath, true);
                    FileInfo dstInfo = new FileInfo(dstPath);
                    if (dstInfo.Exists && dstInfo.Length == srcInfo.Length)
                    {
                        copiedBytes = dstInfo.Length;
                        errorMsg = null;
                        return true;
                    }
                    errorMsg = string.Format("Tamaño inconsistente tras copia (origen: {0}, destino: {1}).", srcInfo.Length, dstInfo.Exists ? dstInfo.Length : -1);
                }
                catch (Exception ex)
                {
                    errorMsg = ex.Message;
                }
                if (attempt < 3)
                {
                    Thread.Sleep(400);
                }
            }
            return false;
        }

        private void PruneOldBackups(string serviceBackupDir, int retentionCount)
        {
            if (retentionCount <= 0 || !Directory.Exists(serviceBackupDir)) return;
            try
            {
                string[] dirs = Directory.GetDirectories(serviceBackupDir);
                if (dirs.Length <= retentionCount) return;

                Array.Sort(dirs, delegate(string a, string b)
                {
                    return StringComparer.OrdinalIgnoreCase.Compare(Path.GetFileName(b), Path.GetFileName(a));
                });

                int removed = 0;
                for (int i = retentionCount; i < dirs.Length; i++)
                {
                    try
                    {
                        Directory.Delete(dirs[i], true);
                        removed++;
                    }
                    catch (Exception ex)
                    {
                        AppendLog(generalLogBox, string.Format("⚠️ [BACKUP ROTACIÓN] No se pudo eliminar '{0}': {1}", dirs[i], ex.Message));
                    }
                }
                if (removed > 0)
                {
                    AppendLog(generalLogBox, string.Format("🧹 [BACKUP ROTACIÓN] Se eliminaron {0} respaldo(s) antiguo(s) (retención: {1}).", removed, retentionCount));
                }
            }
            catch { }
        }

        private bool BackupServiceDatabase(ManagedService srv, out string backupSummary)
        {
            backupSummary = "";
            List<string> dbFiles = ResolveServiceDbFiles(srv);
            if (dbFiles.Count == 0)
            {
                AppendLog(generalLogBox, string.Format("ℹ️ [2/5] No se encontró base de datos previa para {0}; omitiendo respaldo.", srv.Id));
                backupSummary = "sin BD previa";
                return true;
            }

            string serviceBackupDir = Path.Combine(backupRootDir, srv.Id);
            string timestamp = DateTime.Now.ToString("yyyy-MM-dd_HH-mm-ss");
            string shortCommit = GetShortGitCommitSync(srv.FolderPath);
            string snapshotDir = Path.Combine(serviceBackupDir, timestamp + "_" + shortCommit);
            if (Directory.Exists(snapshotDir))
            {
                snapshotDir = Path.Combine(serviceBackupDir, timestamp + "_" + shortCommit + "_" + DateTime.Now.Ticks.ToString());
            }

            AppendLog(generalLogBox, string.Format("💾 [2/5] Respaldando base de datos de {0} antes de actualizar...", srv.Id));

            try
            {
                Directory.CreateDirectory(snapshotDir);
            }
            catch (Exception ex)
            {
                AppendLog(generalLogBox, string.Format("❌ [BACKUP ERROR] No se pudo crear carpeta '{0}': {1}", snapshotDir, ex.Message));
                return false;
            }

            List<string> filesToCopy = new List<string>();
            HashSet<string> seenSrc = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            foreach (string dbPath in dbFiles)
            {
                if (seenSrc.Add(dbPath))
                {
                    filesToCopy.Add(dbPath);
                }
                string ext = Path.GetExtension(dbPath).ToLowerInvariant();
                if (ext == ".db" || ext == ".sqlite" || ext == ".sqlite3")
                {
                    string[] companions = new string[] { dbPath + "-wal", dbPath + "-shm", dbPath + "-journal" };
                    foreach (string comp in companions)
                    {
                        if (File.Exists(comp) && seenSrc.Add(comp))
                        {
                            filesToCopy.Add(comp);
                        }
                    }
                }
            }

            long totalBytes = 0;
            int copiedCount = 0;
            HashSet<string> usedDestNames = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            StringBuilder infoBuilder = new StringBuilder();
            infoBuilder.AppendLine("Servicio: " + srv.Id + " (" + srv.Title + ")");
            infoBuilder.AppendLine("Fecha: " + DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss"));
            infoBuilder.AppendLine("Carpeta origen: " + srv.FolderPath);
            infoBuilder.AppendLine("Rama objetivo: " + (!string.IsNullOrEmpty(srv.GitBranch) ? srv.GitBranch : "main"));
            infoBuilder.AppendLine("Commit previo: " + shortCommit);
            infoBuilder.AppendLine("Archivos respaldados:");

            foreach (string srcFile in filesToCopy)
            {
                string destName = Path.GetFileName(srcFile);
                if (!usedDestNames.Add(destName))
                {
                    destName = copiedCount.ToString() + "_" + destName;
                    usedDestNames.Add(destName);
                }
                string dstFile = Path.Combine(snapshotDir, destName);
                long fileBytes;
                string err;
                if (!CopyFileWithVerification(srcFile, dstFile, out fileBytes, out err))
                {
                    AppendLog(generalLogBox, string.Format("❌ [BACKUP ERROR] No se pudo respaldar '{0}': {1}", srcFile, err));
                    try { Directory.Delete(snapshotDir, true); } catch { }
                    return false;
                }
                totalBytes += fileBytes;
                copiedCount++;
                infoBuilder.AppendLine(string.Format("  - {0} ({1} bytes) <- {2}", destName, fileBytes, srcFile));
            }

            try
            {
                File.WriteAllText(Path.Combine(snapshotDir, "backup_info.txt"), infoBuilder.ToString(), Encoding.UTF8);
            }
            catch { }

            PruneOldBackups(serviceBackupDir, backupRetentionCount);

            string sizeText = totalBytes >= 1048576
                ? string.Format("{0:0.00} MB", totalBytes / 1048576.0)
                : string.Format("{0:0.0} KB", totalBytes / 1024.0);
            backupSummary = snapshotDir;
            AppendLog(generalLogBox, string.Format("✅ [BACKUP OK] {0} archivo(s) respaldado(s) ({1}) -> {2}", copiedCount, sizeText, snapshotDir));
            return true;
        }

        private void UnlockManagerExeBeforeGit(string folderPath)
        {
            try
            {
                foreach (string staleOld in Directory.GetFiles(folderPath, "*.exe.old*"))
                {
                    try { File.Delete(staleOld); } catch { }
                }

                string[] exeNames = new string[] { "Gestor_Servidores_CCG.exe", "ccg.exe", "Lanzador_Plataforma.exe" };
                foreach (string exeName in exeNames)
                {
                    string exePath = Path.Combine(folderPath, exeName);
                    if (!File.Exists(exePath)) continue;

                    string oldPath = Path.Combine(folderPath, exeName + ".old");
                    if (File.Exists(oldPath))
                    {
                        try { File.Delete(oldPath); } catch { }
                    }
                    if (File.Exists(oldPath))
                    {
                        oldPath = Path.Combine(folderPath, exeName + ".old." + DateTime.Now.Ticks);
                    }
                    try { File.Move(exePath, oldPath); } catch { }
                }
            }
            catch { }
        }

        private void ReloadAppIcon(string folderPath)
        {
            try
            {
                string icoCandidate = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "app.ico");
                if (!File.Exists(icoCandidate) && !string.IsNullOrEmpty(folderPath))
                {
                    icoCandidate = Path.Combine(folderPath, "app.ico");
                }
                if (File.Exists(icoCandidate))
                {
                    Icon newIcon = new Icon(icoCandidate);
                    this.Icon = newIcon;
                    if (trayIcon != null)
                    {
                        trayIcon.Icon = newIcon;
                    }
                }
            }
            catch { }
        }

        private void EnsurePruebasEnv(string pruebasFolder)
        {
            try
            {
                string backendDir = Path.Combine(pruebasFolder, "backend");
                Directory.CreateDirectory(backendDir);
                string envFile = Path.Combine(backendDir, ".env");
                if (!File.Exists(envFile))
                {
                    StringBuilder sb = new StringBuilder();
                    sb.AppendLine("DATABASE_URL=\"file:./simce.db?connection_limit=1&socket_timeout=10\"");
                    sb.AppendLine("JWT_SECRET=\"5deea0503538dd87b4faa6afada5765cc96ca39dbb0167ccf0ac52566b73284686ceb9ff631020786a4aaae74ef95c74\"");
                    sb.AppendLine("PORT=3601");
                    sb.AppendLine("HOST=127.0.0.1");
                    sb.AppendLine("UPLOADS_DIR=./uploads");
                    File.WriteAllText(envFile, sb.ToString(), Encoding.UTF8);
                }
            }
            catch { }
        }

        // =========================================================================
        // COMMAND RUNNER & GIT COMMIT HELPERS
        // =========================================================================

        private int RunCommandWithLogs(string fileName, string arguments, string workingDir, RichTextBox targetLog, Dictionary<string, string> extraEnv = null)
        {
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo
                {
                    FileName = fileName,
                    Arguments = arguments,
                    WorkingDirectory = Directory.Exists(workingDir) ? workingDir : AppDomain.CurrentDomain.BaseDirectory,
                    UseShellExecute = false,
                    CreateNoWindow = true,
                    RedirectStandardOutput = true,
                    RedirectStandardError = true,
                    StandardOutputEncoding = Encoding.UTF8,
                    StandardErrorEncoding = Encoding.UTF8
                };

                if (extraEnv != null)
                {
                    foreach (KeyValuePair<string, string> kv in extraEnv)
                    {
                        psi.EnvironmentVariables[kv.Key] = kv.Value;
                    }
                }

                using (Process p = new Process { StartInfo = psi })
                {
                    p.OutputDataReceived += (s, e) => { if (e.Data != null) AppendLog(targetLog, "  " + e.Data); };
                    p.ErrorDataReceived += (s, e) => { if (e.Data != null) AppendLog(targetLog, "  " + e.Data); };
                    p.Start();
                    p.BeginOutputReadLine();
                    p.BeginErrorReadLine();
                    p.WaitForExit();
                    return p.ExitCode;
                }
            }
            catch (Exception ex)
            {
                AppendLog(targetLog, "  [Error comando " + fileName + "]: " + ex.Message);
                return -1;
            }
        }

        private void RunSilentCommand(string fileName, string arguments)
        {
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo
                {
                    FileName = fileName,
                    Arguments = arguments,
                    UseShellExecute = false,
                    CreateNoWindow = true
                };
                using (Process p = Process.Start(psi))
                {
                    p.WaitForExit(3000);
                }
            }
            catch { }
        }

        private void RefreshAllGitCommits()
        {
            foreach (ManagedService srv in GetAllManagedServices())
            {
                RefreshGitCommit(srv);
            }
        }

        private static string cachedGitBinary = null;

        public static string ResolveGitExecutable()
        {
            if (cachedGitBinary != null) return cachedGitBinary;

            // 1. Probar "git" directamente en PATH del sistema
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo
                {
                    FileName = "git",
                    Arguments = "--version",
                    UseShellExecute = false,
                    CreateNoWindow = true,
                    RedirectStandardOutput = true
                };
                using (Process p = Process.Start(psi))
                {
                    p.WaitForExit(1500);
                    if (p.ExitCode == 0)
                    {
                        cachedGitBinary = "git";
                        return cachedGitBinary;
                    }
                }
            }
            catch { }

            // 2. Buscar en GitHub Desktop (%LOCALAPPDATA%\GitHubDesktop\app-*\resources\app\git\cmd\git.exe)
            try
            {
                string localAppData = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
                string ghBase = Path.Combine(localAppData, "GitHubDesktop");
                if (Directory.Exists(ghBase))
                {
                    string[] appDirs = Directory.GetDirectories(ghBase, "app-*");
                    Array.Sort(appDirs, StringComparer.OrdinalIgnoreCase);
                    Array.Reverse(appDirs);
                    foreach (string appDir in appDirs)
                    {
                        string candidate = Path.Combine(appDir, "resources", "app", "git", "cmd", "git.exe");
                        if (File.Exists(candidate))
                        {
                            cachedGitBinary = candidate;
                            return cachedGitBinary;
                        }
                    }
                }
            }
            catch { }

            // 3. Buscar en rutas estándar de instalación de Git for Windows
            try
            {
                string progFiles = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles);
                string progFilesX86 = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86);
                string localApp = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
                string[] standard = new string[]
                {
                    Path.Combine(progFiles, "Git", "cmd", "git.exe"),
                    Path.Combine(progFiles, "Git", "bin", "git.exe"),
                    Path.Combine(progFilesX86, "Git", "cmd", "git.exe"),
                    Path.Combine(progFilesX86, "Git", "bin", "git.exe"),
                    Path.Combine(localApp, "Programs", "Git", "cmd", "git.exe"),
                    Path.Combine(localApp, "Programs", "Git", "bin", "git.exe")
                };
                foreach (string s in standard)
                {
                    if (File.Exists(s))
                    {
                        cachedGitBinary = s;
                        return cachedGitBinary;
                    }
                }
            }
            catch { }

            cachedGitBinary = "git";
            return cachedGitBinary;
        }

        private void RefreshGitCommit(ManagedService srv)
        {
            Task.Run(() =>
            {
                string info = "Carpeta no encontrada";
                if (Directory.Exists(srv.FolderPath))
                {
                    string gitDir = Path.Combine(srv.FolderPath, ".git");
                    if (Directory.Exists(gitDir))
                    {
                        try
                        {
                            string gitBin = ResolveGitExecutable();
                            string branchName = "";
                            try
                            {
                                ProcessStartInfo psiBranch = new ProcessStartInfo
                                {
                                    FileName = gitBin,
                                    Arguments = "rev-parse --abbrev-ref HEAD",
                                    WorkingDirectory = srv.FolderPath,
                                    UseShellExecute = false,
                                    CreateNoWindow = true,
                                    RedirectStandardOutput = true,
                                    StandardOutputEncoding = Encoding.UTF8
                                };
                                using (Process pb = Process.Start(psiBranch))
                                {
                                    branchName = pb.StandardOutput.ReadToEnd().Trim();
                                    pb.WaitForExit(1500);
                                }
                            }
                            catch { }

                            ProcessStartInfo psi = new ProcessStartInfo
                            {
                                FileName = gitBin,
                                Arguments = "log -1 --format=\"%h • %cr (%s)\"",
                                WorkingDirectory = srv.FolderPath,
                                UseShellExecute = false,
                                CreateNoWindow = true,
                                RedirectStandardOutput = true,
                                StandardOutputEncoding = Encoding.UTF8
                            };
                            using (Process p = Process.Start(psi))
                            {
                                string output = p.StandardOutput.ReadToEnd().Trim();
                                p.WaitForExit(2500);
                                if (!string.IsNullOrEmpty(output))
                                    info = (!string.IsNullOrEmpty(branchName) ? "[" + branchName + "] " : "") + output;
                                else
                                    info = "Repositorio Git listo";
                            }
                        }
                        catch
                        {
                            info = "Git disponible";
                        }
                    }
                    else
                    {
                        // Fallback: leer version desde package.json
                        string pkg = Path.Combine(srv.FolderPath, "package.json");
                        if (!File.Exists(pkg))
                        {
                            pkg = Path.Combine(srv.FolderPath, "server", "package.json");
                        }
                        if (File.Exists(pkg))
                        {
                            try
                            {
                                string text = File.ReadAllText(pkg, Encoding.UTF8);
                                Match m = Regex.Match(text, @"""version""\s*:\s*""([^""]+)""");
                                if (m.Success)
                                {
                                    info = (srv.Id == "LABDESK" ? "LabDesk v" : "v") + m.Groups[1].Value + " (Servidor Aula Local)";
                                }
                                else
                                {
                                    info = "Servidor Local Listo";
                                }
                            }
                            catch
                            {
                                info = "Servidor Local Listo";
                            }
                        }
                        else
                        {
                            info = "Servidor Local Listo";
                        }
                    }
                }
                srv.LastCommit = info;
                if (this.IsHandleCreated)
                {
                    this.BeginInvoke((Action)(() =>
                    {
                        if (srv.CommitLabel != null)
                            srv.CommitLabel.Text = (Directory.Exists(Path.Combine(srv.FolderPath, ".git")) ? "Versión Git: " : "Versión: ") + srv.LastCommit;
                    }));
                }
            });
        }

        private void AppendLog(RichTextBox box, string message)
        {
            if (box == null || this.IsDisposed) return;
            string timestamp = DateTime.Now.ToString("HH:mm:ss");
            string formatted = string.Format("[{0}] {1}{2}", timestamp, message, Environment.NewLine);

            if (box.InvokeRequired)
            {
                try
                {
                    box.BeginInvoke((Action)(() => AppendLogDirect(box, formatted)));
                }
                catch { }
            }
            else
            {
                AppendLogDirect(box, formatted);
            }
        }

        private void AppendLogDirect(RichTextBox box, string text)
        {
            if (box.IsDisposed) return;
            if (box.TextLength > 120000)
            {
                box.Clear();
            }
            box.AppendText(text);
            box.SelectionStart = box.TextLength;
            box.ScrollToCaret();
        }

        // =========================================================================
        // WINDOWS STARTUP REGISTRY
        // =========================================================================

        private bool IsStartupEnabled()
        {
            try
            {
                using (RegistryKey key = Registry.CurrentUser.OpenSubKey(REG_RUN_PATH, false))
                {
                    if (key == null) return false;
                    object val = key.GetValue(REG_KEY_NAME);
                    return val != null && val.ToString().IndexOf(Application.ExecutablePath, StringComparison.OrdinalIgnoreCase) >= 0;
                }
            }
            catch
            {
                return false;
            }
        }

        private void SetStartupEnabled(bool enable)
        {
            try
            {
                using (RegistryKey key = Registry.CurrentUser.OpenSubKey(REG_RUN_PATH, true))
                {
                    if (key == null) return;
                    if (enable)
                    {
                        string cmd = "\"" + Application.ExecutablePath + "\" --autostart";
                        key.SetValue(REG_KEY_NAME, cmd);
                        AppendLog(generalLogBox, "✅ [WINDOWS STARTUP] Configurado para iniciar automáticamente con Windows y encender los 4 servidores.");
                    }
                    else
                    {
                        if (key.GetValue(REG_KEY_NAME) != null)
                        {
                            key.DeleteValue(REG_KEY_NAME, false);
                        }
                        AppendLog(generalLogBox, "ℹ️ [WINDOWS STARTUP] Inicio automático con Windows desactivado.");
                    }
                }
            }
            catch (Exception ex)
            {
                AppendLog(generalLogBox, "❌ [ERROR REGISTRO WINDOWS]: " + ex.Message);
            }
        }
    }
}
