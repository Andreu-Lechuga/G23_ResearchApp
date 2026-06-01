# Lumen - Academic Research Platform

Plataforma de investigación académica construida con React para gestión de papers, biblioteca de fuentes, y asistente de investigación con IA.

## 🎯 Estructura Multi-Versión

Este proyecto ahora soporta múltiples versiones de la aplicación accesibles desde diferentes rutas:

```
https://g23-fds26.tech/       → Página de selección de versión
https://g23-fds26.tech/v1/    → Versión 1 (estable)
https://g23-fds26.tech/v2/    → Versión 2 (con módulo de notas)
```

### Diferencias entre versiones:

**Versión 1:**
- Gestión de papers y biblioteca
- Asistente de investigación con IA
- Editor de escritura académica
- Sistema PKM/AKM
- Interfaz minimalista

**Versión 2:**
- Todo lo de Versión 1
- **Nuevo:** Módulo de notas avanzado (`components/notes/`)
- **Nuevo:** Visualización de grafos de conocimiento
- **Nuevo:** Interconexión de conceptos
- Incluye capturas de pantalla en `/screenshots/`

## 🚀 Despliegue Local

Para ejecutar la aplicación localmente, necesitas servir los archivos con un servidor HTTP. Elige una de las siguientes opciones:

### Opción 1: Python (Recomendado)
```bash
cd /home/lettuce/lttc/code/Lumen_ResearchApp/G23_ResearchApp/G23_Prototype
python3 -m http.server 8080
```

### Opción 2: Node.js
```bash
npx serve -p 8080
```

### Opción 3: PHP
```bash
php -S localhost:8080
```

Luego abre tu navegador en:
- **http://localhost:8080** → Selector de versión
- **http://localhost:8080/v1/** → Versión 1
- **http://localhost:8080/v2/** → Versión 2

---

## 🌐 Despliegue con Cloudflare Tunnel

Para hacer tu aplicación accesible públicamente a través de tu dominio `g23-fds26.tech`:

### 1. Instalar cloudflared

```bash
# Linux
wget -q https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
sudo dpkg -i cloudflared-linux-amd64.deb

# Verificar instalación
cloudflared --version
```

### 2. Autenticar con Cloudflare

```bash
cloudflared tunnel login
```

Esto abrirá tu navegador para autenticarte con tu cuenta de Cloudflare.

### 3. Crear el Tunnel

```bash
cloudflared tunnel create lumen-app
```

Guarda el UUID que se genera (ejemplo: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`)

### 4. Configurar DNS

```bash
# Para subdomain lumen.g23-fds26.tech
cloudflared tunnel route dns lumen-app lumen.g23-fds26.tech

# O para dominio raíz g23-fds26.tech
cloudflared tunnel route dns lumen-app g23-fds26.tech
```

### 5. Crear archivo de configuración

Crea el archivo `~/.cloudflared/config.yml` con el siguiente contenido:

```yaml
tunnel: <TU-TUNNEL-UUID>
credentials-file: /home/lettuce/.cloudflared/<TU-TUNNEL-UUID>.json

ingress:
  - hostname: g23-fds26.tech
    service: http://localhost:8080
  - service: http_status:404
```

**Importante:** Reemplaza `<TU-TUNNEL-UUID>` con el UUID que obtuviste en el paso 3.

### 6. Iniciar el servidor y el tunnel

**Terminal 1 - Servidor HTTP:**
```bash
cd /home/lettuce/lttc/code/Lumen_ResearchApp/G23_ResearchApp/G23_Prototype
python3 -m http.server 8080
```

**Terminal 2 - Cloudflare Tunnel:**
```bash
cloudflared tunnel run lumen-app
```

### 7. Acceder a tu aplicación

Abre tu navegador en:
- **https://g23-fds26.tech/** → Selector de versión
- **https://g23-fds26.tech/v1/** → Versión 1
- **https://g23-fds26.tech/v2/** → Versión 2

---

## 🔧 Configuración como Servicio (Opcional)

Para que el servidor y el tunnel inicien automáticamente al arrancar el sistema:

### Servicio HTTP Server

Crea `/etc/systemd/system/lumen-server.service`:

```ini
[Unit]
Description=Lumen HTTP Server
After=network.target

[Service]
Type=simple
User=lettuce
WorkingDirectory=/home/lettuce/lttc/code/Lumen_ResearchApp/G23_ResearchApp/G23_Prototype
ExecStart=/usr/bin/python3 -m http.server 8080
Restart=always

[Install]
WantedBy=multi-user.target
```

### Servicio Cloudflare Tunnel

Crea `/etc/systemd/system/cloudflared-lumen.service`:

```ini
[Unit]
Description=Cloudflare Tunnel for Lumen
After=network.target

[Service]
Type=simple
User=lettuce
ExecStart=/usr/bin/cloudflared tunnel run lumen-app
Restart=always

[Install]
WantedBy=multi-user.target
```

### Activar servicios

```bash
sudo systemctl daemon-reload
sudo systemctl enable lumen-server cloudflared-lumen
sudo systemctl start lumen-server cloudflared-lumen

# Verificar estado
sudo systemctl status lumen-server
sudo systemctl status cloudflared-lumen
```

---

## 📁 Estructura del Proyecto

```
G23_Prototype/
├── index.html              # Página de selección de versión
├── index.html.backup       # Backup de la versión anterior
├── README.md               # Este archivo
├── components/             # Componentes originales (legacy)
├── uploads/                # Recursos originales (legacy)
├── scraps/                 # Bocetos originales (legacy)
├── v1/                     # Versión 1 (estable)
│   ├── index.html
│   ├── components/
│   ├── uploads/
│   └── scraps/
└── v2/                     # Versión 2 (con notas)
    ├── index.html
    ├── components/
    │   ├── notes/          # Módulo de notas (NUEVO)
    │   └── research/
    ├── uploads/
    ├── scraps/
    └── screenshots/        # Capturas de pantalla (NUEVO)
```

---

## 🛠️ Tecnologías

- **React 18.3.1** - Framework UI
- **React DOM 18.3.1** - Renderizado
- **Babel Standalone 7.29.0** - Transpilación JSX en navegador
- **CSS-in-JS** - Estilos inline
- **LocalStorage** - Persistencia de estado

---

## 📝 Notas

- Esta es una aplicación SPA (Single Page Application) que carga React desde CDN
- Los componentes JSX se compilan en el navegador usando Babel Standalone
- No requiere proceso de build ni dependencias npm
- Ideal para prototipado rápido y despliegue simple
- Cada versión es completamente independiente y tiene sus propios componentes

---

## 🔄 Actualizar Versiones

Para actualizar una versión específica:

```bash
# Actualizar v1
cp -r ClaudeDesign_Download_v1/* G23_Prototype/v1/
mv G23_Prototype/v1/Lumen.html G23_Prototype/v1/index.html

# Actualizar v2
cp -r ClaudeDesign_Download_v2/* G23_Prototype/v2/
mv G23_Prototype/v2/Lumen.html G23_Prototype/v2/index.html
```

---

## 🔒 Seguridad

- El servidor HTTP solo debe ser accesible a través del Cloudflare Tunnel
- No expongas el puerto 8080 directamente a internet
- Cloudflare proporciona SSL/TLS automáticamente
- Considera agregar autenticación si manejas datos sensibles

---

## 📧 Soporte

Para problemas o preguntas sobre el despliegue, consulta:
- [Documentación de Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/)
- [Guía de Cloudflared](https://github.com/cloudflare/cloudflared)
- [Repositorio del Proyecto](https://github.com/Andreu-Lechuga/G23_ResearchApp)
