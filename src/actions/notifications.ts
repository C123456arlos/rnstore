// 'use server'

// import { createClient } from "@/supabase/server"

// const supabase = createClient()
// async function sendPushNotification(expoPushToken: string) {
//     const message = {
//         to: expoPushToken,
//         sound: 'default',
//         title: 'Original Title',
//         body: 'And here is the body!',
//         data: { someData: 'goes here' },
//     };

//     await fetch('https://exp.host/--/api/v2/push/send', {
//         method: 'POST',
//         headers: {
//             Accept: 'application/json',
//             'Accept-encoding': 'gzip, deflate',
//             'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(message),
//     });
// }
// export const getUserNotificationToken = async (userId: string) => {
//     const { data, error }: any = (await supabase).from('users').select('expo_notification_token').eq('id', userId).single()
//     if (error) throw new Error(error.message)
//     return data
// }
// export const sendNotification = async (userId: string) => {
//     const tokenData = await getUserNotificationToken(userId)
//     if (!tokenData.expo_notification_token) {
//         return
//     }
//     await sendPushNotification(tokenData.expo_notification_token)
// }



'use server';

import { createClient } from '@/supabase/server';


async function sendPushNotification({
    expoPushToken,
    title,
    body,
}: {
    expoPushToken: string;
    title: string;
    body: string;
}) {
    const message = {
        to: expoPushToken,
        sound: 'default',
        title,
        body,
        data: { someData: 'goes here' },
    };

    await fetch('https://exp.host/--/api/v2/push/send', {
        method: 'POST',
        headers: {
            Accept: 'application/json',
            'Accept-encoding': 'gzip, deflate',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(message),
    });
}

export const getUserNotificationToken = async (userId: string) => {
    const supabase = createClient();
    const { data, error } = await (await supabase)
        .from('users')
        .select('expo_notification_token')
        .eq('id', userId)
        .single();

    if (error) throw new Error(error.message);

    return data;
};

export const sendNotification = async (userId: string, status: string) => {
    const tokenData = await getUserNotificationToken(userId);
    // @ts-ignore
    if (!tokenData.expo_notification_token) {
        return;
    }

    await sendPushNotification({
        // @ts-ignore
        expoPushToken: tokenData.expo_notification_token,
        title: 'Your Order Status',
        body: `Your order is now ${status}`,
    });
};