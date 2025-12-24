import React from "react";
import { useDispatch } from "react-redux";
import { removeFromCart, updateCart } from "../../lib/state/actions";
const Row = ({ id, name, price, quantity , image }) => {
  const dispatch = useDispatch();
  const updateCartAction = (e) => {
    dispatch(updateCart(id, e.target.value));
  };
  const removeFromCartAction = (e) => {
    e.preventDefault();
    
    // Demander la confirmation de suppression
    const isConfirmed = window.confirm("Voulez-vous vraiment supprimer ce produit du panier ?");
  
    if (isConfirmed) {
      dispatch(removeFromCart(id));
      
      // Afficher une alerte après la suppression
      window.alert("Produit supprimé du panier.");
    }
  };
  
  return (
    <tr>
      <td>
        <figure className="itemside">
          <div className="aside">
            <img src={`data:image/png;base64,${image}`} className="img-sm" />
          </div>
          <figcaption className="info">
            <a href="#" className="title text-dark">
              {name}
            </a>
          </figcaption>
        </figure>
      </td>
      <td>
        <select
          className="form-control"
          value={quantity}
          onChange={updateCartAction}
        >
          <option>1</option>
          <option>2</option>
          <option>3</option>
          <option>4</option>
          <option>5</option>
        </select>
      </td>
      <td>
        <div className="price-wrap">
          <span className="price">TND{price * quantity}</span>
        </div>
      </td>
      <td className="text-right">
        
        <a
          href=""
          className="btn btn-light btn-round"
          onClick={removeFromCartAction}
        >
          {" "}
          Remove
        </a>
      </td>
    </tr>
  );
};
export default Row;
