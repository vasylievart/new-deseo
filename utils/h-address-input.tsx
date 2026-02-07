'use client';


import React, { useState } from 'react';
import {HereFetchSuggestions} from "@/lib/here-fetch-suggestion";
import AddressSuggestionList from "@/lib/address-suggestion-list";

interface AddressInputProps {
    onChange?: (value: {
        full: string;
        country: string;
        city: string;
        postAddress: string;
        deliveryAddress: string;
    }) => void;
}

export const HAddressInput: React.FC<AddressInputProps> = ({ onChange }) => {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState<any[]>([]);
    const [error, setError] = useState<string | null>(null);

    const apiKey = 'Ow-LpqmrvJfcEhCv3IdpjKkf1VOz80Y8i49hn9VZ2fw'; // Replace with your HERE API key

    const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);

        if (value.length >= 3) {
            try {
                const addressSuggestions = await HereFetchSuggestions(value, apiKey);
                setSuggestions(addressSuggestions);
                setError(null);
            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError('An unknown error occurred');
                }
            }
        } else {
            setSuggestions([]);
        }
    };

    const handleSelect = (address: any) => {
        const components = address.address;

        const selectedAddress = {
            full: address.display_name,
            country: components.countryName || '',
            city: components.city || components.town || components.village || '',
            postAddress: components.postalCode || '',
            deliveryAddress: `${components.street || ''} ${components.house_number || ''}`.trim(),
        };
        console.log("Address",components);

        setQuery("");
        setSuggestions([]);
        onChange?.(selectedAddress);
    };

    return (
        <div  className="relative flex flex-col">
            <label>Search your address</label>
            <input
                type="text"
                value={query}
                onChange={handleInputChange}
                placeholder="Enter your address"
                className={'w-[400px] h-[36px] border border-text_green bg-text_beige'}
            />
            {error && <div style={{color: 'red', marginTop: '8px'}}>{error}</div>}

            {suggestions.length > 0 && (
                <AddressSuggestionList suggestions={suggestions} onSelect={handleSelect} />
            )}
        </div>
    );
};