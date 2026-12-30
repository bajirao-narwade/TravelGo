# TravelGo Login Integration

## Add to your existing project
Copy these files into your existing `TravelGo/public/` folder:
- `login.html`
- `register.html`
- `auth.css`
- `auth.js`
- `images/travelgo-login-bg.png`

If your homepage navigation has Login and Sign Up buttons, use:
```html
<a href="login.html">Login</a>
<a href="register.html">Sign Up</a>
```

Your Express server should serve the public folder:
```js
app.use(express.static("public"));
```

Run your existing server with `node server.js`, then visit:
- http://localhost:3000/login.html
- http://localhost:3000/register.html

## Important
This is a local frontend demonstration. It stores demo credentials in localStorage and is NOT secure for production. Do not use real passwords. Connect Firebase Authentication before deploying a real account system. The image uses a local file, so the background works without a remote image URL.
