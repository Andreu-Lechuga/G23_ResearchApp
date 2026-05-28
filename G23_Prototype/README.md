# Lumen - Academic Research Platform

Plataforma de investigación académica construida con React para gestión de papers, biblioteca de fuentes, y asistente de investigación con IA.

## 🚀 Despliegue Local

Para ejecutar la aplicación localmente, necesitas servir los archivos con un servidor HTTP. Elige una de las siguientes opciones:

### Opción 1: Python (Recomendado)
```bash
cd /home/lettuce/lttc/code/Lumen_ResearchApp/Lumen_Prototype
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

Luego abre tu navegador en: **http://localhost:8080**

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
  - hostname: lumen.g23-fds26.tech
    service: http://localhost:8080
  - service: http_status:404
```

**Importante:** Reemplaza `<TU-TUNNEL-UUID>` con el UUID que obtuviste en el paso 3.

### 6. Iniciar el servidor y el tunnel

**Terminal 1 - Servidor HTTP:**
```bash
cd /home/lettuce/lttc/code/Lumen_ResearchApp/Lumen_Prototype
python3 -m http.server 8080
```

**Terminal 2 - Cloudflare Tunnel:**
```bash
cloudflared tunnel run lumen-app
```

### 7. Acceder a tu aplicación

Abre tu navegador en: **https://lumen.g23-fds26.tech**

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
WorkingDirectory=/home/lettuce/lttc/code/Lumen_ResearchApp/Lumen_Prototype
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
Lumen_Prototype/
├── index.html              # Aplicación principal
├── components/             # Componentes React (JSX)
│   ├── Sidebar.jsx
│   ├── HomeView.jsx
│   ├── LibraryView.jsx
│   ├── PKMView.jsx
│   ├── AKMView.jsx
│   ├── ProfileView.jsx
│   ├── AlexandriaView.jsx
│   ├── CommunityView.jsx
│   └── research/           # Módulo de investigación
│       ├── Chrome.jsx
│       ├── data.jsx
│       ├── ResearchView.jsx
│       ├── WriteView.jsx
│       └── Shared.jsx
├── uploads/                # Recursos y archivos subidos
└── scraps/                 # Bocetos y prototipos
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
