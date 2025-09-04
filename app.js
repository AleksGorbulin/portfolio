//   import express from 'express'
//   import {} from 'dotenv/config'
//   import routes from './routes/routes.js'
//   // import {} from './db/connect.js'
//   import connectDB from './db/connect.js'
//   import bodyParser from 'body-parser'
//   import session from 'express-session'
//   import flash from 'connect-flash'

// const app = express()


// // REGISTER VIEW ENGINE
// app.set('view engine', 'ejs')

// app.use(bodyParser.urlencoded({extended:false}))
// app.use(bodyParser.json()) 
// app.use(session({
//   secret: 'secret',
//   cookie: {maxAge:60000},
//   resave:false,
//   saveUninitialized:false
// }))

// app.use(flash())
// // app.use('/api/v1/employees', routes)

// app.use('/',routes)

// app.use((req, res)=>{res.status(404).render('404',  { title:'Page Not Found'})})


//   const PORT = process.env.PORT || 5003
//   // app.listen(PORT, () => console.log(`Server started on port ${PORT}`))

//   const init = async()=>{
//     try {
//       await connectDB(process.env.DB)
//       console.log("Connected to database...")
//       app.listen(PORT, () => console.log(`Server started on port ${PORT}`))
//     }
//     catch(error){
//       console.log(error)
//     }
//   }
//   init()






import express from 'express'
import {} from 'dotenv/config'
import routes from './routes/routes.js'
import connectDB from './db/connect.js'
import bodyParser from 'body-parser'
import session from 'express-session'
import flash from 'connect-flash'
import MongoStore from 'connect-mongo'

// NEW: currentUser middleware
const attachUser = (req, res, next) => {
  // Make user available on req and in views
  res.locals.currentUser = req.session.user || null;
  req.user = req.session.user || null;
  next();
};

const app = express()

app.set('view engine', 'ejs')

// Parse
app.use(bodyParser.urlencoded({extended:false}))
app.use(bodyParser.json())

// Session (use Mongo store so sessions survive restarts)
app.use(session({
  secret: process.env.SESSION_SECRET || 'secret',
  cookie: {maxAge: 1000 * 60 * 60 * 8}, // 8 hours
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.DB,
    collectionName: 'sessions'
  })
}))

app.use((req, res, next) => {
  console.log('SID:', req.sessionID, 'Has user?', !!req.session.user);
  next();
});

app.use(flash())
app.use(attachUser)

// Auth routes (we’ll add these next)
import authRoutes from './routes/auth.js'
app.use('/', authRoutes)

// Protected app routes
app.use('/', routes)

// 404
app.use((req, res)=>{res.status(404).render('404',  { title:'Page Not Found'})})

const PORT = process.env.PORT || 5003
const init = async()=>{
  try {
    await connectDB(process.env.DB)
    console.log("Connected to database...")
    app.listen(PORT, () => console.log(`Server started on port ${PORT}`))
  }
  catch(error){
    console.log(error)
  }
}
init()
