/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {


        remotePatterns: [
            {
                protocol: 'https',
                // hostname: 'kvwhublcpcbxlcuxutoa.supabase.co',
                hostname: 'kvwhublcpcbxlcuxutoa.supabase.co',
            },
            {
                protocol: 'https',
                // hostname: 'kvwhublcpcbxlcuxutoa.supabase.co',
                hostname: 'images.unsplash.com',
            }
        ]
    }
};

export default nextConfig;


// module.exports = {
//     images: {
//         domains: ['kvwhublcpcbxlcuxutoa.supabase.co',
//             'kvwhublcpcbxlcuxutoa.supabase.co'
//         ],
//     },
// };