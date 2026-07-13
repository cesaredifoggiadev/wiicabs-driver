import router from '@/router';

export async function globalGuard() {
    const value = sessionStorage.getItem('firstAccess');
    if(value === 'true') {
        router.replace('/home');
    }
}