package cl.colegiocerrogrande.launcher

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.io.BufferedReader
import java.io.InputStreamReader
import java.io.OutputStreamWriter
import java.net.HttpURLConnection
import java.net.URL

object KeyValidator {

    sealed class ValidationResult {
        data class Valid(val usuarioNombre: String, val usuarioEmail: String) : ValidationResult()
        data class Invalid(val code: String, val message: String) : ValidationResult()
        data class NetworkError(val message: String) : ValidationResult()
    }

    suspend fun validate(
        baseUrl: String,
        key: String,
        deviceId: String,
        deviceName: String,
        osVersion: String,
        appVersion: String
    ): ValidationResult = withContext(Dispatchers.IO) {
        val urlStr = "${baseUrl.trimEnd('/')}/api/launcher/validar-key"
        var conn: HttpURLConnection? = null
        try {
            val payload = JSONObject().apply {
                put("key", key.trim().uppercase())
                put("device_id", deviceId)
                put("device_name", deviceName)
                put("plataforma", "android")
                put("os_version", osVersion)
                put("app_version", appVersion)
            }.toString()

            conn = (URL(urlStr).openConnection() as HttpURLConnection).apply {
                requestMethod = "POST"
                connectTimeout = 6000
                readTimeout = 6000
                doOutput = true
                setRequestProperty("Content-Type", "application/json; charset=UTF-8")
                setRequestProperty("User-Agent", "CCGLauncher-Android/$appVersion")
            }

            OutputStreamWriter(conn.outputStream, Charsets.UTF_8).use { writer ->
                writer.write(payload)
                writer.flush()
            }

            val code = conn.responseCode
            val stream = if (code in 200..299) conn.inputStream else conn.errorStream
            val body = if (stream != null) {
                BufferedReader(InputStreamReader(stream, Charsets.UTF_8)).use { it.readText() }
            } else {
                ""
            }

            val json = try { JSONObject(body) } catch (_: Exception) { JSONObject() }
            if (code in 200..299 && json.optBoolean("ok", false)) {
                ValidationResult.Valid(
                    usuarioNombre = json.optString("usuario_nombre", ""),
                    usuarioEmail = json.optString("usuario_email", "")
                )
            } else {
                ValidationResult.Invalid(
                    code = json.optString("code", "ERROR"),
                    message = json.optString("message", "Key no válida o revocada.")
                )
            }
        } catch (e: Exception) {
            ValidationResult.NetworkError("Error validando Key: ${e.message ?: "conexión fallida"}")
        } finally {
            conn?.disconnect()
        }
    }
}
