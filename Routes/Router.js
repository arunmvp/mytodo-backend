import express from "express";
import todo from "../Model/todo.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const find = await todo.find()
    res.json(find);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const title = req.body.title;
    const newtitle = new todo({title});
    const saved = await newtitle.save();
    res.json(saved);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/delete/:id', async (req,res)=>{
   try {
    const remove = req.params.id 
    const removed = await todo.findByIdAndDelete(remove)
    res.json(removed)
    } catch (error) {
    res.status(400).json({ error: error.message });
   }
})

router.put('/edit/:id', async (req,res)=>{
  try {
    const removeId = req.params.id
    const finding = await todo.findByIdAndUpdate(removeId, {title : req.body.updatedTask}, {new : true})
    res.json(finding)
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
})




export default router
