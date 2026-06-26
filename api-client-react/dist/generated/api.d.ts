import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { Announcement, AnnouncementInput, AuditLogListResponse, GameUpdate, HealthStatus, ListAuditLogsParams, ListTicketsParams, ListUpdatesParams, ListUsersParams, StaffStats, Ticket, TicketInput, TicketListResponse, TicketMessage, TicketMessageInput, TicketNote, TicketNoteInput, TicketTimelineEvent, TicketTrackResponse, TicketUpdate, TrackTicketParams, UpdateInput, UpdateListResponse, UpdatePatch, UserListResponse, UserProfile, UserProfileUpdate } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * @summary Health check
 */
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetMeUrl: () => string;
/**
 * @summary Get current user profile
 */
export declare const getMe: (options?: RequestInit) => Promise<UserProfile>;
export declare const getGetMeQueryKey: () => readonly ["/api/users/me"];
export declare const getGetMeQueryOptions: <TData = Awaited<ReturnType<typeof getMe>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMe>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMe>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMeQueryResult = NonNullable<Awaited<ReturnType<typeof getMe>>>;
export type GetMeQueryError = ErrorType<void>;
/**
 * @summary Get current user profile
 */
export declare function useGetMe<TData = Awaited<ReturnType<typeof getMe>>, TError = ErrorType<void>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMe>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateMeUrl: () => string;
/**
 * @summary Update current user profile
 */
export declare const updateMe: (userProfileUpdate: UserProfileUpdate, options?: RequestInit) => Promise<UserProfile>;
export declare const getUpdateMeMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateMe>>, TError, {
        data: BodyType<UserProfileUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateMe>>, TError, {
    data: BodyType<UserProfileUpdate>;
}, TContext>;
export type UpdateMeMutationResult = NonNullable<Awaited<ReturnType<typeof updateMe>>>;
export type UpdateMeMutationBody = BodyType<UserProfileUpdate>;
export type UpdateMeMutationError = ErrorType<unknown>;
/**
* @summary Update current user profile
*/
export declare const useUpdateMe: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateMe>>, TError, {
        data: BodyType<UserProfileUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateMe>>, TError, {
    data: BodyType<UserProfileUpdate>;
}, TContext>;
export declare const getListUsersUrl: (params?: ListUsersParams) => string;
/**
 * @summary List users (staff only)
 */
export declare const listUsers: (params?: ListUsersParams, options?: RequestInit) => Promise<UserListResponse>;
export declare const getListUsersQueryKey: (params?: ListUsersParams) => readonly ["/api/users", ...ListUsersParams[]];
export declare const getListUsersQueryOptions: <TData = Awaited<ReturnType<typeof listUsers>>, TError = ErrorType<unknown>>(params?: ListUsersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listUsers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listUsers>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListUsersQueryResult = NonNullable<Awaited<ReturnType<typeof listUsers>>>;
export type ListUsersQueryError = ErrorType<unknown>;
/**
 * @summary List users (staff only)
 */
export declare function useListUsers<TData = Awaited<ReturnType<typeof listUsers>>, TError = ErrorType<unknown>>(params?: ListUsersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listUsers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetUserByIdUrl: (userId: string) => string;
/**
 * @summary Get user profile by ID (staff only)
 */
export declare const getUserById: (userId: string, options?: RequestInit) => Promise<UserProfile>;
export declare const getGetUserByIdQueryKey: (userId: string) => readonly [`/api/users/${string}`];
export declare const getGetUserByIdQueryOptions: <TData = Awaited<ReturnType<typeof getUserById>>, TError = ErrorType<void>>(userId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getUserById>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getUserById>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetUserByIdQueryResult = NonNullable<Awaited<ReturnType<typeof getUserById>>>;
export type GetUserByIdQueryError = ErrorType<void>;
/**
 * @summary Get user profile by ID (staff only)
 */
export declare function useGetUserById<TData = Awaited<ReturnType<typeof getUserById>>, TError = ErrorType<void>>(userId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getUserById>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateTicketUrl: () => string;
/**
 * @summary Submit a support ticket
 */
export declare const createTicket: (ticketInput: TicketInput, options?: RequestInit) => Promise<Ticket>;
export declare const getCreateTicketMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createTicket>>, TError, {
        data: BodyType<TicketInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createTicket>>, TError, {
    data: BodyType<TicketInput>;
}, TContext>;
export type CreateTicketMutationResult = NonNullable<Awaited<ReturnType<typeof createTicket>>>;
export type CreateTicketMutationBody = BodyType<TicketInput>;
export type CreateTicketMutationError = ErrorType<unknown>;
/**
* @summary Submit a support ticket
*/
export declare const useCreateTicket: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createTicket>>, TError, {
        data: BodyType<TicketInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createTicket>>, TError, {
    data: BodyType<TicketInput>;
}, TContext>;
export declare const getListTicketsUrl: (params?: ListTicketsParams) => string;
/**
 * @summary List tickets
 */
export declare const listTickets: (params?: ListTicketsParams, options?: RequestInit) => Promise<TicketListResponse>;
export declare const getListTicketsQueryKey: (params?: ListTicketsParams) => readonly ["/api/tickets", ...ListTicketsParams[]];
export declare const getListTicketsQueryOptions: <TData = Awaited<ReturnType<typeof listTickets>>, TError = ErrorType<unknown>>(params?: ListTicketsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listTickets>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listTickets>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListTicketsQueryResult = NonNullable<Awaited<ReturnType<typeof listTickets>>>;
export type ListTicketsQueryError = ErrorType<unknown>;
/**
 * @summary List tickets
 */
export declare function useListTickets<TData = Awaited<ReturnType<typeof listTickets>>, TError = ErrorType<unknown>>(params?: ListTicketsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listTickets>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getTrackTicketUrl: (params: TrackTicketParams) => string;
/**
 * @summary Track a ticket by ID and email
 */
export declare const trackTicket: (params: TrackTicketParams, options?: RequestInit) => Promise<TicketTrackResponse>;
export declare const getTrackTicketQueryKey: (params?: TrackTicketParams) => readonly ["/api/tickets/track", ...TrackTicketParams[]];
export declare const getTrackTicketQueryOptions: <TData = Awaited<ReturnType<typeof trackTicket>>, TError = ErrorType<void>>(params: TrackTicketParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof trackTicket>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof trackTicket>>, TError, TData> & {
    queryKey: QueryKey;
};
export type TrackTicketQueryResult = NonNullable<Awaited<ReturnType<typeof trackTicket>>>;
export type TrackTicketQueryError = ErrorType<void>;
/**
 * @summary Track a ticket by ID and email
 */
export declare function useTrackTicket<TData = Awaited<ReturnType<typeof trackTicket>>, TError = ErrorType<void>>(params: TrackTicketParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof trackTicket>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetTicketUrl: (ticketId: string) => string;
/**
 * @summary Get a ticket by ID
 */
export declare const getTicket: (ticketId: string, options?: RequestInit) => Promise<Ticket>;
export declare const getGetTicketQueryKey: (ticketId: string) => readonly [`/api/tickets/${string}`];
export declare const getGetTicketQueryOptions: <TData = Awaited<ReturnType<typeof getTicket>>, TError = ErrorType<void>>(ticketId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getTicket>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getTicket>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetTicketQueryResult = NonNullable<Awaited<ReturnType<typeof getTicket>>>;
export type GetTicketQueryError = ErrorType<void>;
/**
 * @summary Get a ticket by ID
 */
export declare function useGetTicket<TData = Awaited<ReturnType<typeof getTicket>>, TError = ErrorType<void>>(ticketId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getTicket>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateTicketUrl: (ticketId: string) => string;
/**
 * @summary Update ticket (staff only)
 */
export declare const updateTicket: (ticketId: string, ticketUpdate: TicketUpdate, options?: RequestInit) => Promise<Ticket>;
export declare const getUpdateTicketMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateTicket>>, TError, {
        ticketId: string;
        data: BodyType<TicketUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateTicket>>, TError, {
    ticketId: string;
    data: BodyType<TicketUpdate>;
}, TContext>;
export type UpdateTicketMutationResult = NonNullable<Awaited<ReturnType<typeof updateTicket>>>;
export type UpdateTicketMutationBody = BodyType<TicketUpdate>;
export type UpdateTicketMutationError = ErrorType<unknown>;
/**
* @summary Update ticket (staff only)
*/
export declare const useUpdateTicket: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateTicket>>, TError, {
        ticketId: string;
        data: BodyType<TicketUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateTicket>>, TError, {
    ticketId: string;
    data: BodyType<TicketUpdate>;
}, TContext>;
export declare const getDeleteTicketUrl: (ticketId: string) => string;
/**
 * @summary Delete ticket (owner only)
 */
export declare const deleteTicket: (ticketId: string, options?: RequestInit) => Promise<void>;
export declare const getDeleteTicketMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteTicket>>, TError, {
        ticketId: string;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteTicket>>, TError, {
    ticketId: string;
}, TContext>;
export type DeleteTicketMutationResult = NonNullable<Awaited<ReturnType<typeof deleteTicket>>>;
export type DeleteTicketMutationError = ErrorType<unknown>;
/**
* @summary Delete ticket (owner only)
*/
export declare const useDeleteTicket: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteTicket>>, TError, {
        ticketId: string;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteTicket>>, TError, {
    ticketId: string;
}, TContext>;
export declare const getGetTicketMessagesUrl: (ticketId: string) => string;
/**
 * @summary Get ticket messages
 */
export declare const getTicketMessages: (ticketId: string, options?: RequestInit) => Promise<TicketMessage[]>;
export declare const getGetTicketMessagesQueryKey: (ticketId: string) => readonly [`/api/tickets/${string}/messages`];
export declare const getGetTicketMessagesQueryOptions: <TData = Awaited<ReturnType<typeof getTicketMessages>>, TError = ErrorType<unknown>>(ticketId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getTicketMessages>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getTicketMessages>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetTicketMessagesQueryResult = NonNullable<Awaited<ReturnType<typeof getTicketMessages>>>;
export type GetTicketMessagesQueryError = ErrorType<unknown>;
/**
 * @summary Get ticket messages
 */
export declare function useGetTicketMessages<TData = Awaited<ReturnType<typeof getTicketMessages>>, TError = ErrorType<unknown>>(ticketId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getTicketMessages>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getAddTicketMessageUrl: (ticketId: string) => string;
/**
 * @summary Add a message to a ticket
 */
export declare const addTicketMessage: (ticketId: string, ticketMessageInput: TicketMessageInput, options?: RequestInit) => Promise<TicketMessage>;
export declare const getAddTicketMessageMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof addTicketMessage>>, TError, {
        ticketId: string;
        data: BodyType<TicketMessageInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof addTicketMessage>>, TError, {
    ticketId: string;
    data: BodyType<TicketMessageInput>;
}, TContext>;
export type AddTicketMessageMutationResult = NonNullable<Awaited<ReturnType<typeof addTicketMessage>>>;
export type AddTicketMessageMutationBody = BodyType<TicketMessageInput>;
export type AddTicketMessageMutationError = ErrorType<unknown>;
/**
* @summary Add a message to a ticket
*/
export declare const useAddTicketMessage: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof addTicketMessage>>, TError, {
        ticketId: string;
        data: BodyType<TicketMessageInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof addTicketMessage>>, TError, {
    ticketId: string;
    data: BodyType<TicketMessageInput>;
}, TContext>;
export declare const getGetTicketTimelineUrl: (ticketId: string) => string;
/**
 * @summary Get ticket timeline events
 */
export declare const getTicketTimeline: (ticketId: string, options?: RequestInit) => Promise<TicketTimelineEvent[]>;
export declare const getGetTicketTimelineQueryKey: (ticketId: string) => readonly [`/api/tickets/${string}/timeline`];
export declare const getGetTicketTimelineQueryOptions: <TData = Awaited<ReturnType<typeof getTicketTimeline>>, TError = ErrorType<unknown>>(ticketId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getTicketTimeline>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getTicketTimeline>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetTicketTimelineQueryResult = NonNullable<Awaited<ReturnType<typeof getTicketTimeline>>>;
export type GetTicketTimelineQueryError = ErrorType<unknown>;
/**
 * @summary Get ticket timeline events
 */
export declare function useGetTicketTimeline<TData = Awaited<ReturnType<typeof getTicketTimeline>>, TError = ErrorType<unknown>>(ticketId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getTicketTimeline>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetTicketNotesUrl: (ticketId: string) => string;
/**
 * @summary Get internal staff notes (staff only)
 */
export declare const getTicketNotes: (ticketId: string, options?: RequestInit) => Promise<TicketNote[]>;
export declare const getGetTicketNotesQueryKey: (ticketId: string) => readonly [`/api/tickets/${string}/notes`];
export declare const getGetTicketNotesQueryOptions: <TData = Awaited<ReturnType<typeof getTicketNotes>>, TError = ErrorType<unknown>>(ticketId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getTicketNotes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getTicketNotes>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetTicketNotesQueryResult = NonNullable<Awaited<ReturnType<typeof getTicketNotes>>>;
export type GetTicketNotesQueryError = ErrorType<unknown>;
/**
 * @summary Get internal staff notes (staff only)
 */
export declare function useGetTicketNotes<TData = Awaited<ReturnType<typeof getTicketNotes>>, TError = ErrorType<unknown>>(ticketId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getTicketNotes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getAddTicketNoteUrl: (ticketId: string) => string;
/**
 * @summary Add internal note (staff only)
 */
export declare const addTicketNote: (ticketId: string, ticketNoteInput: TicketNoteInput, options?: RequestInit) => Promise<TicketNote>;
export declare const getAddTicketNoteMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof addTicketNote>>, TError, {
        ticketId: string;
        data: BodyType<TicketNoteInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof addTicketNote>>, TError, {
    ticketId: string;
    data: BodyType<TicketNoteInput>;
}, TContext>;
export type AddTicketNoteMutationResult = NonNullable<Awaited<ReturnType<typeof addTicketNote>>>;
export type AddTicketNoteMutationBody = BodyType<TicketNoteInput>;
export type AddTicketNoteMutationError = ErrorType<unknown>;
/**
* @summary Add internal note (staff only)
*/
export declare const useAddTicketNote: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof addTicketNote>>, TError, {
        ticketId: string;
        data: BodyType<TicketNoteInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof addTicketNote>>, TError, {
    ticketId: string;
    data: BodyType<TicketNoteInput>;
}, TContext>;
export declare const getListUpdatesUrl: (params?: ListUpdatesParams) => string;
/**
 * @summary List news updates
 */
export declare const listUpdates: (params?: ListUpdatesParams, options?: RequestInit) => Promise<UpdateListResponse>;
export declare const getListUpdatesQueryKey: (params?: ListUpdatesParams) => readonly ["/api/updates", ...ListUpdatesParams[]];
export declare const getListUpdatesQueryOptions: <TData = Awaited<ReturnType<typeof listUpdates>>, TError = ErrorType<unknown>>(params?: ListUpdatesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listUpdates>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listUpdates>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListUpdatesQueryResult = NonNullable<Awaited<ReturnType<typeof listUpdates>>>;
export type ListUpdatesQueryError = ErrorType<unknown>;
/**
 * @summary List news updates
 */
export declare function useListUpdates<TData = Awaited<ReturnType<typeof listUpdates>>, TError = ErrorType<unknown>>(params?: ListUpdatesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listUpdates>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateUpdateUrl: () => string;
/**
 * @summary Create a news update (staff only)
 */
export declare const createUpdate: (updateInput: UpdateInput, options?: RequestInit) => Promise<GameUpdate>;
export declare const getCreateUpdateMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createUpdate>>, TError, {
        data: BodyType<UpdateInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createUpdate>>, TError, {
    data: BodyType<UpdateInput>;
}, TContext>;
export type CreateUpdateMutationResult = NonNullable<Awaited<ReturnType<typeof createUpdate>>>;
export type CreateUpdateMutationBody = BodyType<UpdateInput>;
export type CreateUpdateMutationError = ErrorType<unknown>;
/**
* @summary Create a news update (staff only)
*/
export declare const useCreateUpdate: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createUpdate>>, TError, {
        data: BodyType<UpdateInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createUpdate>>, TError, {
    data: BodyType<UpdateInput>;
}, TContext>;
export declare const getGetUpdateUrl: (updateId: number) => string;
/**
 * @summary Get a news update
 */
export declare const getUpdate: (updateId: number, options?: RequestInit) => Promise<GameUpdate>;
export declare const getGetUpdateQueryKey: (updateId: number) => readonly [`/api/updates/${number}`];
export declare const getGetUpdateQueryOptions: <TData = Awaited<ReturnType<typeof getUpdate>>, TError = ErrorType<unknown>>(updateId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getUpdate>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getUpdate>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetUpdateQueryResult = NonNullable<Awaited<ReturnType<typeof getUpdate>>>;
export type GetUpdateQueryError = ErrorType<unknown>;
/**
 * @summary Get a news update
 */
export declare function useGetUpdate<TData = Awaited<ReturnType<typeof getUpdate>>, TError = ErrorType<unknown>>(updateId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getUpdate>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getPatchUpdateUrl: (updateId: number) => string;
/**
 * @summary Edit a news update (staff only)
 */
export declare const patchUpdate: (updateId: number, updatePatch: UpdatePatch, options?: RequestInit) => Promise<GameUpdate>;
export declare const getPatchUpdateMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof patchUpdate>>, TError, {
        updateId: number;
        data: BodyType<UpdatePatch>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof patchUpdate>>, TError, {
    updateId: number;
    data: BodyType<UpdatePatch>;
}, TContext>;
export type PatchUpdateMutationResult = NonNullable<Awaited<ReturnType<typeof patchUpdate>>>;
export type PatchUpdateMutationBody = BodyType<UpdatePatch>;
export type PatchUpdateMutationError = ErrorType<unknown>;
/**
* @summary Edit a news update (staff only)
*/
export declare const usePatchUpdate: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof patchUpdate>>, TError, {
        updateId: number;
        data: BodyType<UpdatePatch>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof patchUpdate>>, TError, {
    updateId: number;
    data: BodyType<UpdatePatch>;
}, TContext>;
export declare const getDeleteUpdateUrl: (updateId: number) => string;
/**
 * @summary Delete a news update (staff only)
 */
export declare const deleteUpdate: (updateId: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteUpdateMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteUpdate>>, TError, {
        updateId: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteUpdate>>, TError, {
    updateId: number;
}, TContext>;
export type DeleteUpdateMutationResult = NonNullable<Awaited<ReturnType<typeof deleteUpdate>>>;
export type DeleteUpdateMutationError = ErrorType<unknown>;
/**
* @summary Delete a news update (staff only)
*/
export declare const useDeleteUpdate: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteUpdate>>, TError, {
        updateId: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteUpdate>>, TError, {
    updateId: number;
}, TContext>;
export declare const getListAnnouncementsUrl: () => string;
/**
 * @summary List announcements
 */
export declare const listAnnouncements: (options?: RequestInit) => Promise<Announcement[]>;
export declare const getListAnnouncementsQueryKey: () => readonly ["/api/announcements"];
export declare const getListAnnouncementsQueryOptions: <TData = Awaited<ReturnType<typeof listAnnouncements>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAnnouncements>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listAnnouncements>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListAnnouncementsQueryResult = NonNullable<Awaited<ReturnType<typeof listAnnouncements>>>;
export type ListAnnouncementsQueryError = ErrorType<unknown>;
/**
 * @summary List announcements
 */
export declare function useListAnnouncements<TData = Awaited<ReturnType<typeof listAnnouncements>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAnnouncements>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateAnnouncementUrl: () => string;
/**
 * @summary Create announcement (staff only)
 */
export declare const createAnnouncement: (announcementInput: AnnouncementInput, options?: RequestInit) => Promise<Announcement>;
export declare const getCreateAnnouncementMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createAnnouncement>>, TError, {
        data: BodyType<AnnouncementInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createAnnouncement>>, TError, {
    data: BodyType<AnnouncementInput>;
}, TContext>;
export type CreateAnnouncementMutationResult = NonNullable<Awaited<ReturnType<typeof createAnnouncement>>>;
export type CreateAnnouncementMutationBody = BodyType<AnnouncementInput>;
export type CreateAnnouncementMutationError = ErrorType<unknown>;
/**
* @summary Create announcement (staff only)
*/
export declare const useCreateAnnouncement: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createAnnouncement>>, TError, {
        data: BodyType<AnnouncementInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createAnnouncement>>, TError, {
    data: BodyType<AnnouncementInput>;
}, TContext>;
export declare const getDeleteAnnouncementUrl: (announcementId: number) => string;
/**
 * @summary Delete announcement (staff only)
 */
export declare const deleteAnnouncement: (announcementId: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteAnnouncementMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteAnnouncement>>, TError, {
        announcementId: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteAnnouncement>>, TError, {
    announcementId: number;
}, TContext>;
export type DeleteAnnouncementMutationResult = NonNullable<Awaited<ReturnType<typeof deleteAnnouncement>>>;
export type DeleteAnnouncementMutationError = ErrorType<unknown>;
/**
* @summary Delete announcement (staff only)
*/
export declare const useDeleteAnnouncement: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteAnnouncement>>, TError, {
        announcementId: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteAnnouncement>>, TError, {
    announcementId: number;
}, TContext>;
export declare const getGetStaffStatsUrl: () => string;
/**
 * @summary Get staff dashboard statistics
 */
export declare const getStaffStats: (options?: RequestInit) => Promise<StaffStats>;
export declare const getGetStaffStatsQueryKey: () => readonly ["/api/staff/stats"];
export declare const getGetStaffStatsQueryOptions: <TData = Awaited<ReturnType<typeof getStaffStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getStaffStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getStaffStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetStaffStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getStaffStats>>>;
export type GetStaffStatsQueryError = ErrorType<unknown>;
/**
 * @summary Get staff dashboard statistics
 */
export declare function useGetStaffStats<TData = Awaited<ReturnType<typeof getStaffStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getStaffStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListAuditLogsUrl: (params?: ListAuditLogsParams) => string;
/**
 * @summary List audit logs (staff only)
 */
export declare const listAuditLogs: (params?: ListAuditLogsParams, options?: RequestInit) => Promise<AuditLogListResponse>;
export declare const getListAuditLogsQueryKey: (params?: ListAuditLogsParams) => readonly ["/api/staff/logs", ...ListAuditLogsParams[]];
export declare const getListAuditLogsQueryOptions: <TData = Awaited<ReturnType<typeof listAuditLogs>>, TError = ErrorType<unknown>>(params?: ListAuditLogsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAuditLogs>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listAuditLogs>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListAuditLogsQueryResult = NonNullable<Awaited<ReturnType<typeof listAuditLogs>>>;
export type ListAuditLogsQueryError = ErrorType<unknown>;
/**
 * @summary List audit logs (staff only)
 */
export declare function useListAuditLogs<TData = Awaited<ReturnType<typeof listAuditLogs>>, TError = ErrorType<unknown>>(params?: ListAuditLogsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAuditLogs>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export {};
//# sourceMappingURL=api.d.ts.map