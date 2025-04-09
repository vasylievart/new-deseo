import React from 'react';

interface FormatColorProps {
    colorNames: string[];
}

const FormatColor: React.FC<FormatColorProps> = ({ colorNames }) => {
    const colorMap: { [key: string]: string } = {
        red: 'red',
        blue: 'blue',
        green: 'green',
        yellow: 'yellow',
        black: 'black',
        white: 'white',
        gray: 'gray',
        silver: 'silver',
        gold: 'gold',
        purple: 'purple',
        orange: 'orange',
        brown: 'brown',
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center' }}>
            {colorNames.map((colorName, index) => {
                const cssColor = colorMap[colorName.toLowerCase()] || colorName;

                return (
                    <React.Fragment key={index}>
                        <div
                            style={{
                                width: '20px',
                                height: '20px',
                                backgroundColor: cssColor,
                                marginRight: '8px',
                                border: '1px solid #ccc',
                            }}
                        />
                        {index < colorNames.length - 1 && <span>{colorName}, </span>}
                        {index === colorNames.length -1 && <span>{colorName}</span>}
                    </React.Fragment>
                );
            })}
        </div>
    );
};

export default FormatColor;