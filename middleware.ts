import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware(req) {
        return NextResponse.next();
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token
        },
    }
);

export const config = {
    matcher: [
<<<<<<< HEAD
=======
        "/blood-donation/:path*",
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a
        "/dashboard/:path*"
    ]
}; 