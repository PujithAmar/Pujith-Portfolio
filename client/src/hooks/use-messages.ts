import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { MessageInput, MessageResponse } from "@shared/routes";

export function useCreateMessage() {
  return useMutation<MessageResponse, Error, MessageInput>({
    mutationFn: async (data: MessageInput) => {
      const res = await fetch(api.messages.create.path, {
        method: api.messages.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        const errorData = (await res
          .json()
          .catch(() => ({ message: "Failed to send message" }))) as {
          message?: string;
        };
        throw new Error(errorData.message || "Failed to send message");
      }
      
      return await res.json();
    }
  });
}
