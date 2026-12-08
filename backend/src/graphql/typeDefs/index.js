 //typeDefs/index.js
import { gql } from "apollo-server-express";

export default gql`

  type User {
    id: ID!
    name: String
    email: String
    role: String
  }

  type Product {
    id: ID!
    name: String
    description: String
    price: Float
    stock: Int
    seller: User
    category: String
    rating: Float
    reviews: [Review]
  }

  type CartItem {
    product: Product
    quantity: Int
  }

  type Cart {
    id: ID!
    user: User
    items: [CartItem]
  }

  type OrderItem {
    product: Product
    quantity: Int
    price: Float
  }
  
  type Message {
  id: ID!
  sender: User
  text: String
  createdAt: String
  }

  type Payment {
    status: String
    razorpayOrderId: String
    razorpayPaymentId: String
  }

  type Order {
    id: ID!
    user: User
    items: [OrderItem]
    totalPrice: Float
    status: String
    payment: Payment
  }
      
  type Review{
      id : ID!
      user: User
      product: Product
      rating: Int
      comment: String
  }

  type Chat {
      id: ID!
      users: [User]
      messages: [Message]
  }
  
  type RazorpayOrderResponse {
    id: String!
    amount: Int!
    currency: String!
  }
  
  type type Wishlist {
    id: ID!
    user: User
    products: [Product]
  }
  
  type AdminStats {
    totalUsers: Int!
    totalProducts: Int!
    totalOrders: Int!
    totalRevenue: Float!
    pendingOrders: Int!
    confirmedOrders: Int!
    shippedOrders: Int!
    deliveredOrders: Int!
    cancelledOrders: Int!
  }

  type Query {
    test: String  # 1
    products: [Product]  #2
    product(id: ID!): Product  #3
    cart: Cart  #4
    orders: [Order]   #5
    reviews(productId: ID!): [Review]  #6
    myChats: [Chat]  #7
    chat(chatId: ID!): Chat  #8
    me: User  #9
    adminTest : String #10
    adminStats: AdminStats #11
    adminOrders: [Order] #12
    adminProducts: [Product] #13
    wishlist: Wishlist #14
  }



  type Mutation {

    # Auth motations
    # 1
    register(name: String!, email: String!, password: String!, role: String): User
    # 2
    login(email: String!, password: String!): String
    # 3
    addProduct(name: String!, price: Float!, description: String): Product
    
    # Cart mutations
    # 4
    addToCart(productId: ID!, quantity: Int!): Cart
    # 5
    removeFromCart(productId: ID!): Cart
    # 6
    updateCartQuantity(
      productId: ID!
      quantity: Int!
    ): Cart
    # 7
    createOrder: Order

    #8
    cancelOrder(orderId : ID!): Order
    
    #9
    addReview(productId: ID!, rating: Int, comment: String) : Review

    #10
    createChat(userId: ID!): Chat
    #11
    sendMessage(
      chatId: ID!
      text: String!
    ): Message
    
    #12
    createRazorpayOrder(orderId: ID!): RazorpayOrderResponse
    #13
    verifyRazorpayPayment(
      orderId: ID!
      razorpayOrderId: String!
      razorpayPaymentId: String!
      razorpaySignature: String!
    ): Order
    #14
    updateOrderStatus(
      orderId: ID!
      status: String!
    ): Order
    #15
    createProduct(
    name: String!
    description: String!
    price: Float!
    image: String
    category: String
    stock: Int!
  ): Product
  #16
  updateProduct(
    productId: ID!
    name: String
    description: String
    price: Float
    image: String
    category: String
    stock: Int
  ): Product
  #17
  createProduct(
    name: String!
    description: String!
    price: Float!
    stock: Int!
    category: String!
  ): Product
  #18
  updateProduct(
    productId: ID!
    name: String
    description: String
    price: Float
    stock: Int
    category: String
  ): Product
  #19
  deleteProduct(productId: ID!): Boolean
  #20
  deleteProduct(productId: ID!): Boolean
  #21
  addToWishlist(productId: ID!): Wishlist
  #22
  removeFromWishlist(productId: ID!): Wishlist
    }
`;