import React from 'react'

const ProductBadge = ({badge}) => {
    if(badge === "choice"){
        return (
            <span className="text-xs xl:text-sm bg-blue-800 tetx-white p-1">
                Shoply's <span className="text-yellow-600"> </span>Choice
            </span>
        )
    }
    else if(badge === "seller"){
        return (
            <span className="text-xs xl:text-sm bg-yellow-600 text-white p-1">
                #1 Best Seller
            </span>
        )
    }
    else if(badge === "limited"){
        <span className="text-xs xl:text-sm bg-red-500 text-white p-1">
            Limited Time Deal
        </span>
    }
  return (
    <div></div>
  )
}

export default ProductBadge