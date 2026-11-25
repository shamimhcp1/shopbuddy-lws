export const orders = [
  {
    id: "ORD-1042",
    customerId: "CUST-1",
    item: "Indoor lant setup with white metal stand",
    price: 900,
    status: "pending",
    eta: null,
    address: "93, Shah Makhdum Avenue, Sector-12, Uttara, Dhaka-1230",
  },
  {
    id: "ORD-1043",
    customerId: "CUST-1",
    item: "Mini aquarium + live plant combo",
    price: 1200,
    status: "pending",
    eta: null,
    address: "Flat A5, 3/8, Lalmatia liberty Block G Lalmatia Dhaka",
  },
  {
    id: "ORD-1044",
    customerId: "CUST-1",
    item: "Wireless Earbuds Pro",
    price: 59,
    status: "shipped",
    eta: "Thursday",
    address: "12 Lake Road, Dhaka",
  },
  {
    id: "ORD-1045",
    customerId: "CUST-1",
    item: "Phone Case (Black)",
    price: 15,
    status: "delivered",
    eta: null,
    address: "12 Lake Road, Dhaka",
  },
  {
    id: "ORD-2001",
    customerId: "CUST-2",
    item: "Gaming Laptop",
    price: 1299,
    status: "processing",
    eta: "Next Monday",
    address: "221B Baker Street, London",
  },
];

export function findOrder(orderId: string) {
  return orders.find((order) => order.id === orderId);
}
