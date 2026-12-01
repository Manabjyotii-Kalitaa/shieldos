import {
    createSelector,
    createEntityAdapter
} from "@reduxjs/toolkit";
import { apiSlice } from "../../app/api/apiSlice.jsx"

const assignedtasksAdapter = createEntityAdapter({
    sortComparer: (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
})

const initialState = assignedtasksAdapter.getInitialState()

export const assignedtasksApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getassignedtasks: builder.query({
            query: () => ({
                url: '/tasks',
                validateStatus: (response, result) => {
                    return response.status === 200 && !result.isError
                },
            }),
            transformResponse: responseData => {
                const loadedassignedtasks = responseData.map(assignedtask => {
                    assignedtask.id = assignedtask._id
                    return assignedtask
                });
                return assignedtasksAdapter.setAll(initialState, loadedassignedtasks)
            },
            providesTags: (result, error, arg) => {
                if (result?.ids) {
                    return [
                        { type: 'AssignedTask', id: 'LIST' },
                        ...result.ids.map(id => ({ type: 'AssignedTask', id }))
                    ]
                } else return [{ type: 'AssignedTask', id: 'LIST' }]
            }
        }),
        addNewassignedtask: builder.mutation({
            query: initialassignedtaskData => ({
                url: '/tasks',
                method: 'POST',
                body: {
                    ...initialassignedtaskData,
                }
            }),
            invalidatesTags: [
                { type: 'AssignedTask', id: "LIST" }
            ]
        }),
        updateassignedtask: builder.mutation({
            query: initialassignedtaskData => ({
                url: '/tasks',
                method: 'PATCH',
                body: {
                    ...initialassignedtaskData,
                }
            }),
            invalidatesTags: (result, error, arg) => [
                { type: 'AssignedTask', id: arg.id }
            ]
        }),
        deleteassignedtask: builder.mutation({
            query: ({ id }) => ({
                url: `/tasks`,
                method: 'DELETE',
                body: { id }
            }),
            invalidatesTags: (result, error, arg) => [
                { type: 'AssignedTask', id: arg.id }
            ]
        }),
    }),
})

export const {
    useGetassignedtasksQuery,
    useAddNewassignedtaskMutation,
    useUpdateassignedtaskMutation,
    useDeleteassignedtaskMutation,
} = assignedtasksApiSlice

// returns the query result object
export const selectassignedtasksResult = assignedtasksApiSlice.endpoints.getassignedtasks.select()

// creates memoized selector
const selectassignedtasksData = createSelector(
    selectassignedtasksResult,
    assignedtasksResult => assignedtasksResult.data // normalized state object with ids & entities
)

//getSelectors creates these selectors and we rename them with aliases using destructuring
export const {
    selectAll: selectAllassignedtasks,
    selectById: selectassignedtaskById,
    selectIds: selectassignedtaskIds
    // Pass in a selector that returns the assignedtasks slice of state
} = assignedtasksAdapter.getSelectors(state => selectassignedtasksData(state) ?? initialState)