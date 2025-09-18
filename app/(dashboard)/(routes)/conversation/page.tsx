"use client";

import * as z from "zod";
import { Heading } from "@/components/heading";
import { useForm } from "react-hook-form";
import { zodResolver} from "@hookform/resolvers/zod";
import { MessageSquare } from "lucide-react";
import { formSchema } from "./constants";
import { Form, FormField, FormItem, FormControl } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChatCompletionRequestMessage } from "openai";
import { Empty } from "@/components/empty";
import { Loader } from "@/components/loader";
import { cn } from "@/lib/utils";
import { UserAvatar } from "@/components/user-avatar";
import { BotAvatar } from "@/components/bot-avatar";
import { useProModal } from "@/hooks/use-pro-modal";

const ConversationPage = () => {
    const proModal = useProModal();
    const router = useRouter();
    const [messages, setMessages] = useState<ChatCompletionRequestMessage[]>([]);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: { 
            prompt: "" 
        }
    });
    

    const isLoading = form.formState.isSubmitting;

    const onSubmit = async(values: z.infer<typeof formSchema>) => {
        try {
            const userMessage: ChatCompletionRequestMessage = {
                role: "user",
                content: values.prompt,
            };
            const newMessages = [...messages, userMessage];

            const response = await axios.post("/api/conversation", {
                messages: newMessages,
            });

            setMessages((current) => [...current, userMessage, response.data]);

            form.reset();
        } catch (error:any) {
            if (error?.response?.status===403){
                proModal.onOpen(); 
            }
            // console.log(error);
        } finally {
            router.refresh();
        }
    };

    return (
        <div>
            <Heading 
                title="Conversation"
                description="AI conversation model."
                icon={MessageSquare}
                iconColor="text-violet-500"
                bgColor="bg-violet-500/20"
            />
            <div className="px-4 lg:px-8">
                <div>
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className="rounded-lg border w-full p-4 px-3 md:px-6 focus-within:shadow-sm grid grid-col-12 gap-2"
                        >
                            <FormField 
                                name="prompt" 
                                render={({ field }) => (
                                    <FormItem className="col-span-12 lg:col-span-6">
                                        <FormControl className="m-0 p-0">
                                            <Input className="border-0 outline-none focus-visible:ring-0 focus-visible:ring-transparent"
                                                    disabled={isLoading}
                                                    placeholder="Message Cara..."
                                                    {...field}>
                                            </Input>
                                        </FormControl>
                                    </FormItem>
                            )}/>
                            <Button className="col-span-12 lg:col-span w-full" type="submit" disabled={isLoading} >
                                send
                            </Button>
                        </form>
                    </Form>
                </div>
                <div className="space-y-4 mt-4">
                    {isLoading && (
                        <div className="p-8 rounded-lg w-full flex items-center justify-center bg-muted">
                            <Loader/>
                        </div>
                    )}
                    {messages.length === 0 && !isLoading && (
                        <Empty label="No conversation with Cara!"></Empty>
                    )}

                    <div className="flex flex-col-reverse gap-y-4">
                        {messages.map((message) => (
                            <div 
                                key={message.content}
                                className={cn("p-8 w-full flex items-start gap-x-8 rounded-lg", 
                                message.role === "user" ? "bg-white border border border-black/10" : "bg-muted")}
                            >
                                {message.role === "user" ? <UserAvatar/> : <BotAvatar/>}
                                
                                {/* <p className="text-sm">
                                    {message.content}
                                </p> */}

                                <div 
                                className="text-sm message-content" 
                                dangerouslySetInnerHTML={{ 
                                    __html: message.content
                                    .replace(/###\s*(.*?)\s*\n/g, '<h2>$1</h2>') // Converts '###' to <h2> tags
                                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Converts '**' to <strong> tags
                                    .replace(/\n/g, '<br/>') // Converts newlines to <br>
                                }} 
                                />


                                <style jsx>{`
                                .message-content h2 {
                                    font-size: 1.5em;
                                    font-weight: bold;
                                    margin-top: 0.5em;
                                    margin-bottom: 0.5em;
                                }

                                .message-content strong {
                                    font-weight: bold;
                                }

                                .message-content br {
                                    margin-bottom: 0.5em; /* Adjust as needed */
                                }
                                `}</style>
                            
                            </div>
                        ))}
                    </div>           
                </div>
            </div>

        </div>
    );
}

export default ConversationPage;