const formatSizes = (sizes: number[]): string => {
    return sizes.map((size) => `${size} ⌀`).join(', ');
};
export default formatSizes;
