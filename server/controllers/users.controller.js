// const Products = require('../models/Product');
// const Orders = require('../models/Orders');
// const Customers = require('../models/Customer');

// exports.getOrderById = async (req, res) => {
//   try {
//     const {orderId} = req.params;
//     const orders = await Orders.find({_id:orderId})
//    .populate("customer_id")
//    .populate("items.product_id")

//     const formatOrder = orders.map(b => ({
//       _id: b._id,
//       customer:{
//             name:b.customer_id?.name,
//             phone:b.customer_id?.phone,
//            },
//       items:b.items.map(p=>({
//                product:p.product_id?.name,
//                quantity:p.quantity,
//                price_at_order:p.price_at_order,
               
//            })),
//       total_amount:b.total_amount,
//       status: b.status,
//       order_date:b.order_date
//     }));
//   if(!orders){
//             return res.status(400).json({message: 'Order not found'});
//         }
//     res.status(200).json(formatOrder);
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// };

// const formatDate = (date) => {
//   const d = new Date(date);
//   const month = String(d.getMonth() + 1).padStart(2, "0");
//   const day = String(d.getDate()).padStart(2, "0");
//   const year = d.getFullYear();
//   const hours = String(d.getHours()).padStart(2, "0");
//   const minutes = String(d.getMinutes()).padStart(2, "0");

//   return `${year}-${month}-${day}`;
// };
// exports.getDaily = async (req,res) => {
//     try{
//         const sale = await Orders.find()
        
    
//         const formatsale=sale.map(c=>({
           
//            total_sales:c.total_amount,

//            date: formatDate(c.order_date),
          
//         }))
//         res.status(200).json(formatsale)
//     } catch(error){
//         res.status(400).json({error:error.message})
//     }
// }
// exports.createOrders = async (req, res) => {
//   try {
//     const { customer_id, items,quantity, payment_method } = req.body;

//     const newOrder = new Orders({
//       customer_id,
//       items,
//       quantity,
//       payment_method,
      
//     });

//     const savedOrder = await newOrder.save();

//     // Populate để trả về đầy đủ thông tin
//     const populatedOrder = await Orders.findById(savedOrder._id)
//       .populate("customer_id")
//       .populate({
//         path: "items.product_id",
        
//       });

//     // Format dữ liệu trả về
//     const formatted = {

//       message:"Order created successfully",
//       order_id:populatedOrder._id,
//       updated_products: populatedOrder.items.map(c => ({
//         name: c.product_id?.name,
//         stock: c.product_id?.stock,
        
//       })),
//       total_amount: 75000000,
      
//     };
// if(!customer_id){
//             return res.status(400).json({message: 'Customer not found'});
//         }
// // if(!items || !quantity){
// //             return res.status(400).json({message: 'Items required'});
// //         }
//     res.status(201).json(formatted);
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// };