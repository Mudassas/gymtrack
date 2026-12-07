// The only file that knows WHERE member data is stored.
// Later, when we learn backend, only this file will change.

const STORAGE_KEY = "gymtrack_members";

export function loadMembers() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
}

export function saveMembers(members) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
}git add .