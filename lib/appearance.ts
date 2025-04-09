import {Appearance} from "@stripe/stripe-js";

export const appearance: Appearance = {
        theme: "flat",
        variables: {
            fontFamily: "Comfortaa, sans-serif",
            fontSizeBase: "16px",
            spacingUnit: "5px",
            borderRadius: "8px",
            colorPrimary: "#e9e6e1",  // Primary color (e.g., buttons)
            colorText: "#525a49",        // Default text color
            colorBackground: "#e9e6e1",  // Background color
            colorDanger: "#dc3545",   // Error message color
        },
        rules: {
            ".Input": {
                border: "1px solid #525a49",
                padding: "10px",
                borderRadius: "none",
            },
            ".Input:focus": {
                borderColor: "#525a49",
            },
            ".Label": {
                fontWeight: "bold",
            },
            ".Tab": {
                border: "1px solid #525a49",
                borderRadius: "none",
            },
            ".Tab--selected": {
                borderBottomColor: "#525a49",
            },
            ".TabIcon":{
                color: "#525a49",
            },
            ".Block": {
                border: "1px solid #525a49",
                fontSize: "14px",
                fontWeight: "normal",
            }
        },
    };
