import React, { useEffect, useState } from 'react'
import Table from '../components/Table'
import { Box, Typography } from '@mui/material'
import axios from 'axios';
import { host } from '../components/api';
import { toast } from 'react-toastify';
import FloatButton from '../components/FloatButton';
export default function View() {
  const[expense,setexpense]=useState([]);
  const fetchData=async()=>{
    try {
      const res = await axios.get(`${host}/view`)
      console.log(res)
      if(res.data.success){
        setexpense(res.data.data)

      }
    } catch (error) {
      console.log(error)
      toast.error(res.data.message)
      
    }
  }
console.log("This is data",expense)
  //useEffect
  useEffect(()=>{
    fetchData()
  },[])
  return (
    <div>
        <Typography sx={{textAlign:'center',fontweight:'Bold'}}>
            Expense Tracker
        </Typography>
        <Box> 
            <Table fetchData={expense}    refresh={fetchData}/>
            <FloatButton/>
        </Box> 
    </div>
  )
}
