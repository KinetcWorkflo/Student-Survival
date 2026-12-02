export const formatMoney = (e) => `${e < 0 ? `-` : ``}£${Math.abs(e).toFixed(2)}`;
export const formatPoundsRounded = (e) => `£${Math.round(Math.abs(Number(e) || 0))}`;
export const formatPounds = (e) => `£${(Number(e) || 0).toFixed(2)}`;
export const pluralise = (e, t, n) => `${e} ${e === 1 ? t : n || t + `s`}`;
export const sumBy = (e, t) => e.reduce((e, n) => e + t(n), 0);
export const unique = (e) => [...new Set(e)];
