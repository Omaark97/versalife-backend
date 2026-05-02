const express = require('express');
const connectDB = require('./config/database');
const dotenv = require('dotenv');
dotenv.config({ path: './config/.env' });


const app = express();

app.use(express.json());

connectDB();



//const User = require('./models/User');
//const bcrypt = require('bcryptjs');
//app.post('/init-superadmin', async (req, res) => {
//  try {
  //  const existing = await User.findOne({ role: 'SuperAdmin' });
    //if (existing) {
   //   return res.status(400).json({ message: 'SuperAdmin already exists.' });
    //}

   // const hashedPassword = await bcrypt.hash("Admin@Versa2025", 10)

  //  const user = await User.create({
    //  username: 'superadmin',
      //email: 'super@admin.com',
      //password: hashedPassword,
     // role: 'SuperAdmin'
    //});

    //res.status(201).json({ message: 'SuperAdmin created.', user });
 // } catch (err) {
   // res.status(500).json({ message: 'Server error.', error: err.message });
 // }
//});





const patientRoutes = require('./routes/patientRoutes');
const allergyRoutes = require('./routes/allergyRoutes');
const medicationRoutes = require('./routes/medicationRoutes');
const bloodtestRoutes = require('./routes/bloodtestRoutes');
const drRoutes = require('./routes/drRoutes');
const adminRoutes = require('./routes/adminRoutes');


app.use('/api/patient', patientRoutes);
app.use('/api/patient/allergy', allergyRoutes);
app.use('/api/patient/medication', medicationRoutes);
app.use('/api/patient/bloodtest', bloodtestRoutes);
app.use('/api/dr', drRoutes);
app.use('/api/admin', adminRoutes);




const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));





