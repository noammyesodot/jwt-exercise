import Fastify from "fastify";
import jwt from "jsonwebtoken";
const fastify = Fastify({
	logger: false,
});

const SECRET_KEY = 'hazan-goat-hila-pila';

fastify.post("/login", (req, res) => {
	/*
  Gets parameters "username" and "password"
  If they are equal to "alpha" and "AlphaIsSecure":
      generates a JWT with the payload { userId: 1}
  If not:
      returns HTTP 401
  */

	const { username, password } = req.body;

	if (username === "alpha" && password === "AlphaIsSecure") {
		const token = jwt.sign({ userId: 1, username: "alpha" }, SECRET_KEY, {
			expiresIn: "1h",
		});
		res.send({ token: token });
	} else {
		res.status(401).send({ message: "Invalid credentials" });
	}
});

fastify.get("/hello", (req, res) => {
	/*
  Returns "Hello World" if the user is authenticated with a signed JWT with the payload above
  Don't pass the JWT in the body, find out the standard to do it 
  */
});

fastify.listen({ port: 3000 }, (err) => {
	if (err) {
		process.exit(1);
	}
});
