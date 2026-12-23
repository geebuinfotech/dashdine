// Simple navigation hook for client-side routing
export function useNavigate() {
  return (path: string) => {
    window.location.href = path;
  };
}
