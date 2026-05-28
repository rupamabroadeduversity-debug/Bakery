"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const InquiryContext = createContext();

export function InquiryProvider({ children }) {
  const [inquiryItems, setInquiryItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Hydrate from localStorage on client-side mount
  useEffect(() => {
    const saved = localStorage.getItem("bakery_inquiry_cart");
    if (saved) {
      try {
        setInquiryItems(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse inquiry cart from storage", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Sync to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("bakery_inquiry_cart", JSON.stringify(inquiryItems));
    }
  }, [inquiryItems, isLoaded]);

  const addToInquiry = (product, quantity = 1, customizations = {}) => {
    setInquiryItems((prevItems) => {
      const existingIdx = prevItems.findIndex(
        (item) => item.product.id === product.id && 
                  JSON.stringify(item.customizations) === JSON.stringify(customizations)
      );

      if (existingIdx > -1) {
        const updated = [...prevItems];
        updated[existingIdx].quantity += quantity;
        return updated;
      }

      return [...prevItems, { product, quantity, customizations }];
    });
  };

  const removeFromInquiry = (productId, customizations = null) => {
    setInquiryItems((prevItems) => 
      prevItems.filter((item) => {
        if (item.product.id !== productId) return true;
        if (customizations && JSON.stringify(item.customizations) !== JSON.stringify(customizations)) return true;
        return false;
      })
    );
  };

  const updateInquiryQuantity = (productId, quantity, customizations = null) => {
    if (quantity <= 0) {
      removeFromInquiry(productId, customizations);
      return;
    }
    setInquiryItems((prevItems) =>
      prevItems.map((item) => {
        if (item.product.id === productId && (!customizations || JSON.stringify(item.customizations) === JSON.stringify(customizations))) {
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const clearInquiry = () => {
    setInquiryItems([]);
  };

  return (
    <InquiryContext.Provider
      value={{
        inquiryItems,
        addToInquiry,
        removeFromInquiry,
        updateInquiryQuantity,
        clearInquiry,
        itemCount: inquiryItems.reduce((acc, item) => acc + item.quantity, 0),
      }}
    >
      {children}
    </InquiryContext.Provider>
  );
}

export function useInquiry() {
  const context = useContext(InquiryContext);
  if (context === undefined) {
    throw new Error("useInquiry must be used within an InquiryProvider");
  }
  return context;
}
