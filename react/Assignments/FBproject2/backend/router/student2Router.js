import { Router } from "express";
import { getProduct, setProduct,updateProduct,deleteProduct} from "../controller/ProductController.js";

const proRouter = Router();

proRouter.post("/", setProduct)

proRouter.get("/", getProduct);

proRouter.put("/:id", updateProduct);

proRouter.delete("/:id", deleteProduct);

export default proRouter;