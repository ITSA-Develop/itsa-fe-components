export const clearLocalStorage = (key?: string): void => {
	if (key) {
		sessionStorage.removeItem(key);
	} else {
		sessionStorage.clear();
	}
};
