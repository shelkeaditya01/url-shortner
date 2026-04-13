const express=require('express');
const router=express.Router();

const {handleGenerateShortUrl}=require('../Contollers/url');

router.post('/',handleGenerateShortUrl);

module.exports=router;