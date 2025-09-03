import {Router}from 'express'
import {getproducts} from '../controllers/productcontroller.js'

const router=Router()

router.get('/:category/products',getproducts)

export default router