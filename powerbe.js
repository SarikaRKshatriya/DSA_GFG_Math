//Implement the function power(b, e), which calculates b raised to the power of e (i.e. be).
function power(b, e) {
    if (e === 0) return 1;
    if (e < 0) return 1 / power(b, -e);
    return b * power(b, e - 1);
}