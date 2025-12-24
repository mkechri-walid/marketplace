import * as React from 'react';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

export const getOrders = () => {
  return new Promise((onSuccess, onFail) => {
    axios
      .get(`/api/orders`)
      .then((response) => {
        if (response.data) {
          onSuccess(response.data);
        } else {
          onFail('No data received');
        }
      })
      .catch((err) => onFail(err.toString()));
  });
};

export default function AllOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getOrders().then(data => {
      console.log(data);
      setOrders(data);
    }).catch(error => {
      console.error('Failed to fetch orders:', error);
    });
  }, []);

  return (
    <TableContainer component={Paper} className="mt-5 mb-9">
      <Table sx={{ minWidth: 650 }} aria-label="simple table" className="mt-5 mb-9">
        <TableHead>
          <TableRow sx={{ backgroundColor: 'lightblue', boxShadow: '0 4px 8px 0 rgba(0, 0, 255, 0.2)' }}>
            <TableCell sx={{ color: 'white' }}>Name</TableCell>
            <TableCell align="right" sx={{ color: 'white' }}>Price</TableCell>
            <TableCell align="right" sx={{ color: 'white' }}>Quantity</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.length > 0 && orders.map((order) =>
            order.items.map((item) => (
              <TableRow key={item.id} sx={{ backgroundColor: 'blue' }}>
                <TableCell component="th" scope="row" sx={{ color: 'white' }}>{item.name}</TableCell>
                <TableCell align="right" sx={{ color: 'white' }}>{item.price}</TableCell>
                <TableCell align="right" sx={{ color: 'white' }}>{item.quantity}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
