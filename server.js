require('dotenv').config(); // Cargar variables de entorno desde un archivo .env
const express = require('express'); // Importar Express para crear el servidor web
const app = express(); // Crear una instancia de Express
app.use(express.json()); // Middleware para parsear JSON en las solicitudes
const connectDB = require('./config/db'); // Importar la función para conectar a la base de datos MongoDB
connectDB(); // Conectar a la base de datos MongoDB
const User = require('./models/User'); // Importar el modelo de usuario para interactuar con la base de datos
const bcrypt = require('bcryptjs'); // Importar bcrypt para encriptar contraseñas
const jwt = require('jsonwebtoken'); // Importar jsonwebtoken para manejar tokens de autenticación
const auth = require('./middleware/auth'); // Importar el middleware de autenticación


app.get('/', (req, res) => {
  res.send('Hola Mundo desde el servidor!');
});

app.get('/perfil', auth, (req, res) =>{
  res.json({ msg: 'Bienvenido al Perfil privado', user: req.user });
});

// app.get('/usuarios',(req,res)=>{
//     res.json([
//         {id:1, nombre:'Juan'},
//         {id:2, nombre:'María'},
//         {id:3, nombre:'Pedro'},
//         {id:4, nombre:'Ana'},
//         {id:5, nombre:'Luis'}
//     ]);
// });

// app.post('/register', (req,res)=>{
//     const{name, email, password} = req.body;//datos que envia el usuario
//     console.log(name, email, password);
//     res.send('Usuario registrado exitosamente');
// });

app.post('/register', async (req, res) => {
  const { name, email, password, edad } = req.body;
  try {
    // Generar un "salt" (valor aleatorio para reforzar la seguridad) 
    const salt = await bcrypt.genSalt(10);
    //y luego hashear la contraseña usando bcrypt osea Encriptar la contraseña
    const hashedPassword = await bcrypt.hash(password, salt);
    // Guardar usuario con contraseña encriptada
    const newUser = new User({ name, edad, email, password: hashedPassword, edad });
    await newUser.save();
    res.send('Usuario registrado con éxito y contraseña encriptada');
  } catch (err) {
    res.status(500).send('Error al registrar usuario');
  }
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try{
    // Buscar el usuario por email
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({msg: 'Usuario no encontrado'});
    
    // Comparar la contraseña ingresada con la contraseña encriptada en la base de datos
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({msg: 'Contraseña incorrecta'});

    //Crear token JWT para autenticación
    const token = jwt.sign(
      { id: user._id, email: user.email},
      process.env.JWT_SECRET, // Clave secreta para firmar el token (en producción, usar una variable de entorno)
      { expiresIn: '1h' } // El token expirará en 1 hora
    );
    res.json({ msg: 'Autenticación exitosa', token });
  }catch(err){
    res.status(500).json({msg: 'Error en el servidor'});
  }
});

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
