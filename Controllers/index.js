const restaurantList = require("../Models/Restaurants");
// const mealTypes = require("../Models/mealtypes.json");
const User = require("../Models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// exports.getAllRestaurants = (req, res) => {
//     res.status(200).json(restaurantList);
// }

exports.getAllRestaurants = (req, res) => {
  // Query the database to fetch all restaurants
  restaurantList.find()
      .then((restaurantList) => {
          // console.log("restaurant--->>>>",restaurantList)
          // Check if restaurants are found and return them
          if (restaurantList && restaurantList.length > 0) {
              res.status(200).json(restaurantList);  // Send the restaurant data in the response
          } else {
              res.status(404).json({ message: 'No restaurants found' });
          }
      })
      .catch((error) => {
          console.error('Error fetching restaurants:', error);
          res.status(500).json({ message: 'Error fetching restaurants', error: error.message });
      });
};

// exports.getRestaurantById = (req, res) => {
//     const restaurantId = req.params.id;
//     const restaurant = restaurantList.find(value =>  value.id == restaurantId);

//     if (restaurant) {
//         res.status(200).json({ restaurant: restaurant });
//     } else {
//         res.status(404).json({
//             message: "Please provide valid restaurant ID"
//         });
//     }
// }

exports.getRestaurantById = async (req, res) => {
  const restaurantId = req.params.id;

  // console.log('====================================');
  // console.log("restaurantId---->>>", restaurantId);
  // console.log('====================================');

  try {
      // Since your restaurant's 'id' is a number, search by that custom field.
      const restaurant = await restaurantList.findOne({ id: parseInt(restaurantId) });

      if (restaurant) {
          res.status(200).json({ restaurant: restaurant });
      } else {
          res.status(404).json({
              message: "Restaurant not found"
          });
      }
  } catch (error) {
      console.error('Error fetching restaurant by ID:', error);
      res.status(500).json({
          message: 'Error fetching restaurant by ID',
          error: error.message
      });
  }
};


// exports.getRestaurantsByCity = (req, res) => {
//     const city = req.params.city;

//     // const filteredRestaurants = restaurantList.filter(rest => rest.city == city);
//     const filteredRestaurants = restaurantList.filter(rest => rest.city.toLowerCase() === city.toLowerCase());


//     if (filteredRestaurants.length > 0) {
//         res.status(200).json({ restaurantList: filteredRestaurants });
//     } else {
//         res.status(404).json({
//             message: "Please provide valid City Name"
//         });
//     } 
// }

exports.getRestaurantsByCity = (req, res) => {
  const city = req.params.city;

  
  // Query the database for restaurants that match the city
  restaurantList.find({ city: { $regex: city, $options: 'i' } })  // This uses case-insensitive regex to match city
      .then((filteredRestaurants) => {
         

          if (filteredRestaurants.length > 0) {
              res.status(200).json({ restaurantList: filteredRestaurants });
          } else {
              res.status(404).json({
                  message: "No restaurants found for the provided city"
              });
          }
      })
      .catch((error) => {
          console.error('Error fetching restaurants by city:', error);
          res.status(500).json({
              message: 'Error fetching restaurants',
              error: error.message
          });
      });
};

// exports.getRestaurantsByCategory = (req, res) => {
//   const category = req.params.category.toLowerCase();

//   const filteredRestaurants = restaurantList.filter(rest => rest.category.toLowerCase() === category);

//   if (filteredRestaurants.length > 0) {
//       res.status(200).json({ restaurantList: filteredRestaurants });
//   } else {
//       res.status(404).json({
//           message: "No restaurants found for this category"
//       });
//   }
// };


exports.getRestaurantsByCategory = (req, res) => {
  const category = req.params.category.toLowerCase(); // Ensure lowercase for consistency

  // Query the database for restaurants that match the category (case-insensitive)
  restaurantList.find({ category: { $regex: `^${category}$`, $options: 'i' } })
      .then((filteredRestaurants) => {
          if (filteredRestaurants.length > 0) {
              res.status(200).json({ restaurantList: filteredRestaurants });
          } else {
              res.status(404).json({
                  message: "No restaurants found for this category"
              });
          }
      })
      .catch((error) => {
          console.error('Error fetching restaurants by category:', error);
          res.status(500).json({
              message: 'Error fetching restaurants',
              error: error.message
          });
      });
};

// exports.getAllMealTypes((req, res) => {
//     // send back the mealtypes
// });

exports.signup = async (req, res) => {
    try {
      const { name, email, password } = req.body;
      
      const existingUser = await User.findOne({ email });
      if (existingUser) return res.status(400).json({ message: "User already exists" });
  
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new User({ name, email, password: hashedPassword });
  
      await newUser.save();
      res.status(201).json({ message: "User created successfully" });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  };
  
  exports.login = async (req, res) => {
    try {
      const { email, password } = req.body;
  
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ message: "Invalid email or password" });
  
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });
  
      const token = jwt.sign({ id: user._id }, "secretKey", { expiresIn: "1h" });
  
      res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  };
  