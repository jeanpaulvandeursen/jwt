# JWT Secret Generator

This Node.js app generates a strong random JWT secret and stores it securely in a `.env` file.

## Usage

1. Install dependencies (none required for core functionality).
2. Run the secret generator:

```sh
npm run generate-secret
```

This will create or update a `.env` file with a `JWT_SECRET` variable.

To try out the jwt functionality, run the app:

```sh
npm run hello-app
```

* Open a browser and go to http://localhost:3000/index.html
* Click on the 'Call /hello' to see what happens unauthenticated
* Fill in login credentials 'user1':'password123' and click on 'Login'
* Click on the 'Call /hello button' again
* be amazed
* and the some!

## Security

* Keep your `.env` file safe and never commit it to version control.
* The secret is 64 bytes (128 hex characters) for strong security.

## License

MIT
