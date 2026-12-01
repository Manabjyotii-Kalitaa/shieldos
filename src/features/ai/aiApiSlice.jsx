import { apiSlice } from '../../app/api/apiSlice.jsx'

export const aiApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        sendAiChat: builder.mutation({
            query: (message) => ({
                url: '/ai/chat',
                method: 'POST',
                body: { message },
            }),
            invalidatesTags: [
                { type: 'AssignedTask', id: 'LIST' },
                { type: 'Securityreport', id: 'LIST' },
            ],
        }),
    }),
})

export const { useSendAiChatMutation } = aiApiSlice