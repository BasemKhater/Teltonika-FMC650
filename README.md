# Teltonika FMC650 – Heavy Equipment Management (Heavy Duty · CAN Bus)

A web interface for user registration, equipment list, and a per-machine dashboard with operational and diagnostic data (from CAN Bus) and alerts.

## Running the project

Open `index.html` in your browser (double-click or drag into the browser). No server is required for local file opening.

Or run a local server:

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve .
```

Then open: `http://localhost:8080` (or `http://localhost:3000` when using `npx serve`).

## Pages

| Page | Description |
|------|-------------|
| `index.html` | Login / Create account |
| `machines.html` | Equipment list (shown after login) |
| `machine-dashboard.html?id=FMC-650-xxx` | Single-machine dashboard with all parameters and alerts |

## Parameters displayed (CAN / operational)

- Engine RPM  
- Engine hours  
- Coolant temperature  
- Oil pressure  
- Fuel rate / Fuel level  
- Battery voltage  
- Hydraulic pressure  
- Idle time  
- PTO status, Boom operation status, Load / Overload status  
- Active fault codes and fault severity  
- Location (GPS)  
- 4G data transfer  

## Alerts

Alerts are shown when:

- Engine temperature is high  
- Oil pressure is low  
- Battery voltage is low  
- Scheduled maintenance is approaching (engine hours)  
- High-severity fault codes are present  

Each alert includes recommended actions (e.g. check coolant, replace filter).

Current data is **mock** in `js/data.js`. To connect to a real Teltonika FMC650 device, replace the reading functions with requests to your backend or Teltonika RMS/API.

## File structure

```
Teltonika(FMC650)/
├── index.html              # Login / Create account
├── machines.html            # Equipment list
├── machine-dashboard.html   # Machine dashboard
├── css/
│   └── style.css           # Styles
├── js/
│   ├── auth.js             # Login and registration
│   ├── app.js              # Session check and logout
│   └── data.js             # Equipment and readings (replace with API for real device)
└── README.md
```


The UI uses a dark theme with Inter font.

---

## Deployment (free hosting)

### Option 1: GitHub Pages

1. **Create a GitHub repository** (e.g. `Teltonika-FMC650`).

2. **Initialize git and push** (in the project folder):

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/Teltonika-FMC650.git
   git push -u origin main
   ```

3. **Enable GitHub Pages** in the repo:
   - **Settings** → **Pages** → **Source**: Deploy from branch
   - **Branch**: `main` → `/` (root) → Save

4. **Site URL:** `https://YOUR_USERNAME.github.io/Teltonika-FMC650/`

---

### Option 2: Cloudflare Pages

1. **Create a GitHub repo** and push the project (as above).

2. **Cloudflare Pages:**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → **Pages** → **Create project**
   - **Connect to Git** → select your repository
   - **Build settings:**
     - Build command: *(leave empty)*
     - Build output directory: `/`
   - **Save and Deploy**

3. **Or upload without Git:**
   - Pages → **Create project** → **Direct Upload**
   - Drag and drop the entire project folder
   - Deploy

4. **Site URL:** `https://YOUR-PROJECT.pages.dev` (or a custom domain)

---

Both options host static files only. Auth and data use `localStorage` in the browser (demo mode). For real devices, connect to a backend API.
