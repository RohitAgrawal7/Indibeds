# Indibeds Admin Flutter app

The Flutter app calls the Next.js admin API on port 3000. Start the web app
from the repository root with `npm run dev` before signing in.

## API address

- iOS simulator: default `http://127.0.0.1:3000`
- Android emulator: default `http://10.0.2.2:3000`
- Physical phone: use the computer's LAN IP and make the Next server reachable
  on the local network, for example:

```sh
npm run dev -- --hostname 0.0.0.0
cd flutter
flutter run --dart-define=ADMIN_API=http://192.168.1.25:3000
```

Replace `192.168.1.25` with the computer's actual LAN IP. The phone and
computer must be on the same network. If the app still cannot connect, confirm
that `http://<host>:3000` opens in the phone's browser and that the computer's
firewall allows connections to port 3000.
