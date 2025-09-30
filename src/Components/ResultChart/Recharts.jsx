import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const studentsMarks = [
  {
    "id": 1,
    "name": "Alice",
    "physics": 85,
    "chemistry": 78,
    "math": 92
  },
  {
    "id": 2,
    "name": "Brian",
    "physics": 76,
    "chemistry": 81,
    "math": 88
  },
  {
    "id": 3,
    "name": "Catherine",
    "physics": 90,
    "chemistry": 85,
    "math": 95
  },
  {
    "id": 4,
    "name": "David",
    "physics": 67,
    "chemistry": 72,
    "math": 80
  },
  {
    "id": 5,
    "name": "Emma",
    "physics": 88,
    "chemistry": 90,
    "math": 84
  },
  {
    "id": 6,
    "name": "Frank",
    "physics": 70,
    "chemistry": 65,
    "math": 74
  },
  {
    "id": 7,
    "name": "Grace",
    "physics": 92,
    "chemistry": 89,
    "math": 97
  },
  {
    "id": 8,
    "name": "Henry",
    "physics": 81,
    "chemistry": 76,
    "math": 85
  },
  {
    "id": 9,
    "name": "Isabella",
    "physics": 79,
    "chemistry": 83,
    "math": 91
  },
  {
    "id": 10,
    "name": "Jack",
    "physics": 95,
    "chemistry": 92,
    "math": 89
  }
]


const Recharts = () => {
    return (
        <LineChart width={600} height={300} data={studentsMarks}>
            <XAxis dataKey="name"/>
            <YAxis/>
            <Line dataKey="math"/>
            <Line dataKey="physics"/>
            <Line dataKey="chemistry"/>
        </LineChart>
    );
};

export default Recharts;