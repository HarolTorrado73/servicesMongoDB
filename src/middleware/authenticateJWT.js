const jwt = require('jsonwebtoken');

function authenticateJWT(req, res, next) {
  const authHeader = req.headers.authorization;
  const bearerToken = authHeader && authHeader.split(' ')[1];
  const token = bearerToken || (req.session && req.session.token);

  if (!token) {
    return res.sendStatus(403);
  }

  // VALIDACION DEL TOKEN: aqui se verifica firma y vigencia del JWT.
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.sendStatus(403);
    }

    req.user = decoded;
    next();
  });
}

module.exports = authenticateJWT;
