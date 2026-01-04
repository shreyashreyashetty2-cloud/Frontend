import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { Button, FormControl, InputLabel, MenuItem, Paper, Select, TextField } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { host } from '../components/api.js'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

export default function Edit() {
    const navigate = useNavigate()
    const { id } = useParams()

    const [formData, setFormData] = useState({
        title: "",
        amount: "",
        category: ""
    });
    const fetchsingleData = async () => {
            try {
                const res = await axios.get(`${host}/singleview/${id}`)
                console.log(res)
                if (res.data.success) {
                    setFormData(res.data.data)

                }
            } catch (error) {
                console.log(error)
                toast.error("failed to load ex[pense")

            }
        }
    useEffect(() => {
        fetchsingleData()
    },[]
    );

    

    const handleSubmit = async () => {
        try {
            const res = await axios.put(`${host}/updateData/${id}`, formData);
            //console.log(res);
            if (res.data.success) {
                toast.success(res.data.message)
            }
            navigate('/');
        } catch (error) {
            console.log(error)
        }
    };

    return (
        <div>
            <Box>
                <Typography>
                    Edit
                </Typography>
            </Box>
            <Paper>
                <TextField id="outlined-basic" label="Expense Title" variant="outlined" fullWidth sx={{ mb: 2 }} onChange={(e) => setFormData({ ...formData, title: e.target.value })} value={formData.title} />
                <TextField type="number" label="Expense Amount" variant="outlined" fullWidth sx={{ mb: 2 }} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} value={formData.amount} />
                <FormControl fullWidth sx={{ mb: 2 }}>
                    <InputLabel id="demo-simple-select-label">category</InputLabel>
                    <Select

                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="Category"
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })} value={formData.category}
                    >
                        <MenuItem value='Food'>Food</MenuItem>
                        <MenuItem value='Dress'>Dress</MenuItem>
                        <MenuItem value='Other'>Other</MenuItem>
                    </Select>
                </FormControl>
                <Button variant="contained" fullWidth sx={{ mb: 2 }} onClick={handleSubmit}>Submit</Button>
                <Button variant="contained" fullWidth sx={{ mb: 2 }} onClick={() => navigate('/')}>Return to Expense</Button>
            </Paper>
        </div>
    )
}
