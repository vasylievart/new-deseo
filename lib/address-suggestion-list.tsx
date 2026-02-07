import React from 'react';

interface AddressSuggestionListProps {
    suggestions: any[];
    onSelect: (suggestion: any) => void;
}

export const AddressSuggestionList: React.FC<AddressSuggestionListProps> = ({ suggestions, onSelect }) => {
    return (
        <ul
            style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                border: '1px solid #ccc',
                borderRadius: '4px',
                backgroundColor: '#fff',
                zIndex: 1000,
                maxHeight: '200px',
                overflowY: 'auto',
                padding: 0,
                margin: 0,
                listStyleType: 'none',
            }}
        >
            {suggestions.map((suggestion) => (
                <li
                    key={suggestion.id}
                    onClick={() => onSelect(suggestion)}
                    style={{ padding: '8px', cursor: 'pointer', borderBottom: '1px solid #ccc' }}
                >
                    {suggestion.address.label}
                </li>
            ))}
        </ul>
    );
};

export default AddressSuggestionList;
