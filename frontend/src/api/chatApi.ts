import { baseApi } from "./baseApi";
import type { Conversation, ChatResponse } from "../types";

export const chatApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getConversations: builder.query<Conversation[], void>({
      query: () => "/conversations",
      providesTags: ["Conversations"],
    }),
    sendMessage: builder.mutation<ChatResponse, { message: string }>({
      query: (body) => ({
        url: "/conversations/chat",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Conversations"],
    }),
  }),
});

export const { useGetConversationsQuery, useSendMessageMutation } = chatApi;
