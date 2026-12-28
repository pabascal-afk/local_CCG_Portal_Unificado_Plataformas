package cl.colegiocerrogrande.launcher

import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.Settings
import android.view.View
import android.widget.Button
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.ProgressBar
import android.widget.TextView
import java.util.UUID
import androidx.appcompat.app.AppCompatActivity
import androidx.browser.customtabs.CustomTabColorSchemeParams
import androidx.browser.customtabs.CustomTabsIntent
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

class MainActivity : AppCompatActivity() {

    companion object {
        const val ACTION_OPEN_PORTAL = "cl.colegiocerrogrande.launcher.OPEN_PORTAL"
        const val ACTION_OPEN_ASISTENCIA = "cl.colegiocerrogrande.launcher.OPEN_ASISTENCIA"
        private const val PREFS_NAME = "ccg_launcher_prefs"
        private const val KEY_ACTIVATION = "launcher_key"
        private const val KEY_DEVICE_ID = "device_id"
    }

    private val uiScope = CoroutineScope(SupervisorJob() + Dispatchers.Main)
    private var resolveJob: Job? = null

    private lateinit var progressBar: ProgressBar
    private lateinit var tvStatus: TextView
    private lateinit var tvDetail: TextView
    private lateinit var layoutActivation: LinearLayout
    private lateinit var etActivationKey: EditText
    private lateinit var tvActivationError: TextView
    private lateinit var btnActivate: Button
    private lateinit var layoutActions: LinearLayout
    private lateinit var btnOpenPortal: Button
    private lateinit var btnOpenAsistencia: Button
    private lateinit var btnRetry: Button

    private var detectedBaseUrl: String? = null
    private var pendingPath: String = ""
    private var pendingAutoOpen: Boolean = true

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        progressBar = findViewById(R.id.progressBar)
        tvStatus = findViewById(R.id.tvStatus)
        tvDetail = findViewById(R.id.tvDetail)
        layoutActivation = findViewById(R.id.layoutActivation)
        etActivationKey = findViewById(R.id.etActivationKey)
        tvActivationError = findViewById(R.id.tvActivationError)
        btnActivate = findViewById(R.id.btnActivate)
        layoutActions = findViewById(R.id.layoutActions)
        btnOpenPortal = findViewById(R.id.btnOpenPortal)
        btnOpenAsistencia = findViewById(R.id.btnOpenAsistencia)
        btnRetry = findViewById(R.id.btnRetry)

        btnActivate.setOnClickListener {
            val baseUrl = detectedBaseUrl ?: return@setOnClickListener
            val key = etActivationKey.text.toString().trim().uppercase()
            if (key.isEmpty()) {
                showActivationPrompt(baseUrl, "Ingresa una Key válida.")
                return@setOnClickListener
            }
            verifyAndUnlock(baseUrl, key, pendingAutoOpen, pendingPath, fromManualInput = true)
        }

        btnOpenPortal.setOnClickListener {
            detectedBaseUrl?.let { openInBrowser(it, "") } ?: startDetection(autoOpen = true, path = "")
        }

        btnOpenAsistencia.setOnClickListener {
            detectedBaseUrl?.let { openInBrowser(it, "/tomar-asistencia.html") }
                ?: startDetection(autoOpen = true, path = "/tomar-asistencia.html")
        }

        btnRetry.setOnClickListener {
            startDetection(autoOpen = true, path = pendingPath)
        }

        pendingPath = resolveInitialPath(intent)
        startDetection(autoOpen = true, path = pendingPath)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        pendingPath = resolveInitialPath(intent)
        startDetection(autoOpen = true, path = pendingPath)
    }

    override fun onDestroy() {
        super.onDestroy()
        uiScope.cancel()
    }

    private fun resolveInitialPath(intent: Intent?): String {
        return when (intent?.action) {
            ACTION_OPEN_ASISTENCIA -> "/tomar-asistencia.html"
            else -> ""
        }
    }

    private fun startDetection(autoOpen: Boolean, path: String) {
        resolveJob?.cancel()
        detectedBaseUrl = null
        pendingAutoOpen = autoOpen

        progressBar.visibility = View.VISIBLE
        layoutActivation.visibility = View.GONE
        layoutActions.visibility = View.GONE
        tvDetail.visibility = View.GONE
        tvStatus.setTextColor(Color.parseColor("#1E293B"))
        tvStatus.text = getString(R.string.status_starting)

        resolveJob = uiScope.launch {
            val result = NetworkResolver.resolve { msg ->
                withContext(Dispatchers.Main) {
                    tvStatus.text = msg
                }
            }

            when (result) {
                is NetworkResolver.Result.Success -> {
                    detectedBaseUrl = result.baseUrl
                    tvDetail.text = result.baseUrl
                    tvDetail.visibility = View.VISIBLE

                    val savedKey = getSavedKey()
                    if (savedKey.isNullOrBlank()) {
                        progressBar.visibility = View.GONE
                        tvStatus.setTextColor(Color.parseColor("#1E3A8A"))
                        tvStatus.text = "Activación requerida"
                        showActivationPrompt(result.baseUrl, null)
                    } else {
                        verifyAndUnlock(result.baseUrl, savedKey, autoOpen, path, fromManualInput = false, successResult = result)
                    }
                }

                is NetworkResolver.Result.Error -> {
                    progressBar.visibility = View.GONE
                    tvStatus.setTextColor(Color.parseColor("#DC2626"))
                    tvStatus.text = result.message
                    if (!result.detail.isNullOrBlank()) {
                        tvDetail.text = result.detail
                        tvDetail.visibility = View.VISIBLE
                    }
                    btnOpenPortal.visibility = View.GONE
                    btnOpenAsistencia.visibility = View.GONE
                    layoutActions.visibility = View.VISIBLE
                }
            }
        }
    }

    private fun verifyAndUnlock(
        baseUrl: String,
        key: String,
        autoOpen: Boolean,
        path: String,
        fromManualInput: Boolean,
        successResult: NetworkResolver.Result.Success? = null
    ) {
        uiScope.launch {
            progressBar.visibility = View.VISIBLE
            btnActivate.isEnabled = false
            tvActivationError.visibility = View.GONE
            tvStatus.setTextColor(Color.parseColor("#1E293B"))
            tvStatus.text = "Verificando licencia del dispositivo..."

            val appVersion = try {
                packageManager.getPackageInfo(packageName, 0).versionName ?: "1.0"
            } catch (_: Exception) {
                "1.0"
            }
            val deviceName = "${Build.MANUFACTURER} ${Build.MODEL}".trim()
            val osVersion = "Android ${Build.VERSION.RELEASE} (SDK ${Build.VERSION.SDK_INT})"

            val validation = KeyValidator.validate(
                baseUrl = baseUrl,
                key = key,
                deviceId = getOrCreateDeviceId(),
                deviceName = deviceName,
                osVersion = osVersion,
                appVersion = appVersion
            )

            progressBar.visibility = View.GONE
            btnActivate.isEnabled = true

            when (validation) {
                is KeyValidator.ValidationResult.Valid -> {
                    saveKey(key)
                    layoutActivation.visibility = View.GONE
                    if (successResult != null) {
                        tvStatus.setTextColor(
                            if (successResult.mode == NetworkResolver.NetworkMode.LOCAL_SCHOOL) {
                                Color.parseColor("#15803D")
                            } else {
                                Color.parseColor("#0284C7")
                            }
                        )
                        tvStatus.text = successResult.label
                    } else {
                        tvStatus.setTextColor(Color.parseColor("#15803D"))
                        tvStatus.text = "Dispositivo activado"
                    }

                    btnOpenPortal.visibility = View.VISIBLE
                    btnOpenAsistencia.visibility = View.VISIBLE
                    layoutActions.visibility = View.VISIBLE

                    if (autoOpen) {
                        openInBrowser(baseUrl, path)
                    }
                }

                is KeyValidator.ValidationResult.Invalid -> {
                    if (!fromManualInput) clearSavedKey()
                    tvStatus.setTextColor(Color.parseColor("#DC2626"))
                    tvStatus.text = "Activación requerida"
                    showActivationPrompt(baseUrl, validation.message)
                }

                is KeyValidator.ValidationResult.NetworkError -> {
                    tvStatus.setTextColor(Color.parseColor("#DC2626"))
                    tvStatus.text = validation.message
                    if (fromManualInput) {
                        showActivationPrompt(baseUrl, validation.message)
                    } else {
                        btnOpenPortal.visibility = View.GONE
                        btnOpenAsistencia.visibility = View.GONE
                        layoutActions.visibility = View.VISIBLE
                    }
                }
            }
        }
    }

    private fun showActivationPrompt(baseUrl: String, errorMsg: String?) {
        detectedBaseUrl = baseUrl
        layoutActions.visibility = View.GONE
        layoutActivation.visibility = View.VISIBLE
        if (!errorMsg.isNullOrBlank()) {
            tvActivationError.text = errorMsg
            tvActivationError.visibility = View.VISIBLE
        } else {
            tvActivationError.visibility = View.GONE
        }
    }

    private fun getOrCreateDeviceId(): String {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val existing = prefs.getString(KEY_DEVICE_ID, null)
        if (!existing.isNullOrBlank()) return existing

        val androidId = try {
            Settings.Secure.getString(contentResolver, Settings.Secure.ANDROID_ID)
        } catch (_: Exception) {
            null
        }
        val finalId = if (!androidId.isNullOrBlank()) {
            "and-$androidId"
        } else {
            "and-${UUID.randomUUID().toString().replace("-", "")}"
        }
        prefs.edit().putString(KEY_DEVICE_ID, finalId).apply()
        return finalId
    }

    private fun getSavedKey(): String? {
        return getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).getString(KEY_ACTIVATION, null)
    }

    private fun saveKey(key: String) {
        getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putString(KEY_ACTIVATION, key.trim().uppercase())
            .apply()
    }

    private fun clearSavedKey() {
        getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .remove(KEY_ACTIVATION)
            .apply()
    }

    private fun openInBrowser(baseUrl: String, path: String) {
        val fullUrl = baseUrl.trimEnd('/') + path
        val uri = Uri.parse(fullUrl)
        try {
            val colors = CustomTabColorSchemeParams.Builder()
                .setToolbarColor(Color.parseColor("#1E3A8A"))
                .build()
            val customTabsIntent = CustomTabsIntent.Builder()
                .setDefaultColorSchemeParams(colors)
                .setShowTitle(true)
                .build()
            customTabsIntent.launchUrl(this, uri)
        } catch (_: Exception) {
            val fallback = Intent(Intent.ACTION_VIEW, uri).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            startActivity(fallback)
        }
    }
}
