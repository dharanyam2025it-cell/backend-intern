const express=require('express')
const auth=require('../middlewares/authentication')
const accessroles=require('../middlewares/authorization')
const {createproduct,bulkproducts,fetchallproduct,fetchproduct,updateproduct,deleteproduct}=require('../controllers/productcontrollers')
const router=express.Router()
router.post('/products',auth,accessroles("seller","admin"),createproduct)
router.post('/bulk',auth,accessroles("seller","admin"),bulkproducts)
router.get('/products',auth,fetchallproduct)
router.get('/product',auth,fetchproduct)
router.patch('/product/:id',auth,accessroles("seller","admin"),updateproduct)
router.delete('/product/:id',auth,accessroles("seller","admin"),deleteproduct)

module.exports=router