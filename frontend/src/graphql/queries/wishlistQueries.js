
import { gql } from "@apollo/client";

export const GET_WISHLIST = gql`
  query GetWishlist {
    wishlist {
      id
      products {
        id
        name
        description
        price
        stock
        category
        rating
      }
    }
  }
`;
