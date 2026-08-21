import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Increase payload limits for image and audio base64 inputs
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ extended: true, limit: "25mb" }));

// Helper to get Gemini AI instance safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in the environment.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    clinic: "Diseñor Sonreir",
    hasApiKey: !!process.env.GEMINI_API_KEY,
    timestamp: new Date().toISOString(),
  });
});

// Endpoint: Multimodal analysis for Patient smile assessment & Smile Design diagnosis
app.post("/api/gemini/analyze-person", async (req, res) => {
  try {
    const { imageBase64, imageMimeType, voiceText, notes, personData, enableThinking } = req.body;

    const ai = getGeminiClient();

    const parts: any[] = [];

    if (imageBase64 && imageMimeType) {
      const cleanBase64 = imageBase64.includes(",") ? imageBase64.split(",")[1] : imageBase64;
      parts.push({
        inlineData: {
          data: cleanBase64,
          mimeType: imageMimeType || "image/jpeg",
        },
      });
    }

    const promptText = `
Eres el Especialista Principal en Estética Dental y Arquitecto Digital de Sonrisas de "Diseñor Sonreir", una clínica de vanguardia en Diseño de Sonrisa Digital (DSD), Carillas Cerámicas E-Max, Resinas de Alta Estética, Aclaramiento Dental y Gingivoplastia Láser.

Tu tarea es analizar la información del paciente (que puede incluir una foto de sus dientes/sonrisa, una identificación, una nota de voz o datos clínicos preliminares) y devolver un diagnóstico estético preliminar estructurado en JSON.

Datos existentes proporcionados por el paciente:
${JSON.stringify(personData || {})}

Notas o transcripción de audio del paciente:
${voiceText || notes || "Ninguna nota adicional"}

Instrucciones:
1. Extrae o infiere con precisión los campos clínicos y de contacto:
   - nombre: Nombre completo del paciente
   - email: Correo electrónico de contacto
   - telefono: Número de teléfono/WhatsApp
   - ciudad: Ciudad o país
   - motivoConsulta: Motivo principal por el cual desea mejorar su sonrisa (espacios, desgaste, color amarillo, fracturas, asimetría, etc.)
   - categoria: Una opción recomendada entre:
     ("Carillas Cerámicas E-Max", "Diseño en Resina de Alta Estética", "Aclaramiento Dental + Gingivoplastia", "Ortodoncia Invisible + DSD", "Rehabilitación Estética Total", "Valoración General")
   - tonoDeseado: Tono sugerido o solicitado (ej: "BL1 Ultra Blanco Hollywood", "BL2 Blanco Natural Luminoso", "BL3 Blanco Juvenil", "A1 Estético")
   - numeroDientes: Estimación de piezas requeridas (ej: "6 Superiores", "8 Superiores", "10 Superiores", "Arcada Completa")
   - tags: Lista de 3 a 5 etiquetas clave (ej: "Lentes Cerámicos", "Sin Desgaste", "DSD 3D", "Cierre Diastemas", "Mockup Digital")
   - diagnosticoEstetico: Evaluación estética concisa de 2-3 oraciones sobre proporciones dentofaciales, alineación, color y exposición gingival.
   - tratamientoRecomendado: Plan de tratamiento específico sugerido.
   - tiempoEstimado: Duración estimada del procedimiento (ej: "1 sesión clínica (4 horas)", "2 citas (8 días)", "2 sesiones").
   - sugerenciasSeguimiento: 2 a 3 recomendaciones clínicas para la primera consulta presencial o mockup en boca.
   - puntuacionPotencial: Un número de 1 a 100 estimando la viabilidad y potencial estético del caso.

Responde estrictamente en formato JSON válido.
`;

    parts.push({ text: promptText });

    const modelName = "gemini-3.7-flash";
    const config: any = {
      systemInstruction: "Eres un odontólogo experto en diseño de sonrisa, carillas estéticas y estética facial en Diseñor Sonreir. Responde siempre con JSON estructurado.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          nombre: { type: Type.STRING },
          email: { type: Type.STRING },
          telefono: { type: Type.STRING },
          ciudad: { type: Type.STRING },
          motivoConsulta: { type: Type.STRING },
          categoria: { type: Type.STRING },
          tonoDeseado: { type: Type.STRING },
          numeroDientes: { type: Type.STRING },
          tags: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          diagnosticoEstetico: { type: Type.STRING },
          tratamientoRecomendado: { type: Type.STRING },
          tiempoEstimado: { type: Type.STRING },
          sugerenciasSeguimiento: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          puntuacionPotencial: { type: Type.INTEGER },
        },
        required: ["nombre", "email", "categoria", "motivoConsulta", "diagnosticoEstetico", "tratamientoRecomendado", "tags"],
      },
    };

    if (enableThinking) {
      config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
    }

    const response = await ai.models.generateContent({
      model: modelName,
      contents: { parts },
      config,
    });

    const rawText = response.text || "{}";
    const parsed = JSON.parse(rawText.trim());

    res.json({
      success: true,
      data: parsed,
    });
  } catch (error: any) {
    console.error("Error in /api/gemini/analyze-person:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Error al procesar la información de sonrisa con Gemini.",
    });
  }
});

// In-memory appointments store for Diseñor Sonreir
const clinicAppointments: any[] = [];

// Endpoint: Appointments creation & listing
app.post("/api/appointments/book", (req, res) => {
  try {
    const { pacienteNombre, telefono, email, tratamiento, fecha, hora, motivo, tonoPreferencia } = req.body;
    
    if (!pacienteNombre || !telefono || !fecha || !hora) {
      return res.status(400).json({ success: false, error: "Nombre, teléfono, fecha y hora son requeridos." });
    }

    const newAppointment = {
      id: `CITA-${Date.now().toString().slice(-6)}`,
      pacienteNombre,
      telefono,
      email: email || "",
      tratamiento: tratamiento || "Valoración de Diseño de Sonrisa",
      fecha,
      hora,
      motivo: motivo || "Consulta de valoración estética",
      tonoPreferencia: tonoPreferencia || "BL2 Natural",
      estado: "confirmada",
      creadaEn: new Date().toISOString(),
    };

    clinicAppointments.unshift(newAppointment);

    res.json({
      success: true,
      data: newAppointment,
      message: "Cita apartada exitosamente en Diseñor Sonreir.",
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get("/api/appointments", (req, res) => {
  res.json({
    success: true,
    appointments: clinicAppointments,
  });
});

// Endpoint: Multimodal Chat / Dental Aesthetics Virtual Assistant
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { messages, currentImage, enableThinking } = req.body;
    const ai = getGeminiClient();

    // Prepare contents
    const contents: any[] = [];

    // System context
    const systemInstruction = `
Eres el Asistente Experto en Diseño de Sonrisa y Agendamiento de Citas de la clínica "Diseñor Sonreir" (Marca: Diseñor Sonreir).

Información Clave de la Clínica:
- Contacto: Enlace directo a WhatsApp oficial de la clínica (no escribir números de teléfono en el texto, solo referenciar el enlace o botón de WhatsApp).
- Dirección: Av. Médica de Especialistas 102, Piso 4
- Horarios de Atención: Lunes a Sábado de 8:00 AM a 7:00 PM
- Especialidades Principales:
  1. Carillas Cerámicas E-Max (Disilicato de litio, 0.3mm de grosor, 10 a 15+ años de duración, no se manchan).
  2. Diseño de Sonrisa en Resina de Alta Estética Estratificada (1 sesión, microhíbridas de alto pulido, 5 a 7 años de duración).
  3. Aclaramiento Dental LED / Láser (Philips Zoom de alta potencia, hasta 8 tonos más claros).
  4. Gingivoplastia Láser (Armonización de encías y contorno gingival sin sangrado ni suturas).
  5. Escaneo Intraoral 3D y Mockup Digital Smile Design (DSD) para ver el resultado antes de iniciar.
- Tonalidades disponibles: BL1 (Ultra blanco estilo Hollywood), BL2 (Blanco radiante natural - el más solicitado), BL3 (Blanco juvenil suave), A1 (Estético natural).

Tus Funcionalidades:
1. Responder preguntas frecuentes (FAQs): explicar precios aproximados, duración, cero dolor con anestesia computarizada, financiamiento y garantías certificadas.
2. Ayudar a los pacientes a APARTAR SU CITA: indicarles cómo agendar directamente en el sistema de la web, pedirles su nombre, fecha preferida, tratamiento de interés o invitarles a hacer clic en el botón o enlace directo de WhatsApp.
3. Evaluar fotografías de sonrisa que el usuario adjunte: analizar proporciones dentofaciales, simetría gingival, tonalidad y recomendar el procedimiento más adecuado.

Estilo de Comunicación:
- Muy amable, empático, claro, profesional y entusiasta por la salud y belleza dental.
- Usa formato Markdown legible con negritas y listas.
- Invita siempre al paciente a confirmar su valoración o agendar su cita.
- No muestres números de teléfono numéricos en tus respuestas, refiérete siempre a los botones y enlaces de WhatsApp de la página.
`;

    if (Array.isArray(messages)) {
      for (let i = 0; i < messages.length; i++) {
        const msg = messages[i];
        const isLatest = i === messages.length - 1;
        const parts: any[] = [];

        if (isLatest && currentImage && currentImage.base64 && currentImage.mimeType) {
          const cleanBase64 = currentImage.base64.includes(",")
            ? currentImage.base64.split(",")[1]
            : currentImage.base64;
          parts.push({
            inlineData: {
              data: cleanBase64,
              mimeType: currentImage.mimeType || "image/jpeg",
            },
          });
        }

        parts.push({ text: msg.text || "" });

        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts,
        });
      }
    } else {
      contents.push({
        role: "user",
        parts: [{ text: "Hola, ¿cómo funciona el diseño de sonrisa en Diseñor Sonreir y qué tratamiento me recomiendan?" }],
      });
    }

    const config: any = {
      systemInstruction,
    };

    if (enableThinking) {
      config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents,
      config,
    });

    res.json({
      success: true,
      reply: response.text || "No se pudo generar respuesta.",
    });
  } catch (error: any) {
    console.error("Error in /api/gemini/chat:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Error al procesar el mensaje con Gemini.",
    });
  }
});

// Endpoint: Audio transcription & dental goals auto-filling
app.post("/api/gemini/transcribe-audio", async (req, res) => {
  try {
    const { audioBase64, audioMimeType } = req.body;
    if (!audioBase64) {
      return res.status(400).json({ success: false, error: "Audio base64 es requerido" });
    }

    const ai = getGeminiClient();
    const cleanBase64 = audioBase64.includes(",") ? audioBase64.split(",")[1] : audioBase64;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: audioMimeType || "audio/webm",
            },
          },
          {
            text: `Por favor transcribe este audio de un paciente de la clínica de diseño de sonrisa "Diseñor Sonreir" con la mayor fidelidad posible.
Extrae los datos detectados estructurados en formato JSON:
{
  "transcripcion": "Texto completo transcrito",
  "datosDetectados": {
    "nombre": "...",
    "email": "...",
    "telefono": "...",
    "motivoConsulta": "...",
    "tratamientoInteres": "...",
    "tonoDeseado": "...",
    "mensaje": "..."
  }
}`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
      },
    });

    const rawText = response.text || "{}";
    const result = JSON.parse(rawText.trim());

    res.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    console.error("Error in /api/gemini/transcribe-audio:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Error al transcribir el audio dental con Gemini.",
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor Diseñor Sonreir iniciado y escuchando en http://0.0.0.0:${PORT}`);
  });
}

startServer();
