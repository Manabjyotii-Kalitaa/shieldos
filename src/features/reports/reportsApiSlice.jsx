import {
    createSelector,
    createEntityAdapter
} from "@reduxjs/toolkit";
import { apiSlice } from "../../app/api/apiSlice"

const reportsAdapter = createEntityAdapter({
    sortComparer: (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
})

const initialState = reportsAdapter.getInitialState()

export const reportsApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getReports: builder.query({
            query: () => ({
                url: '/reports',
                validateStatus: (response, result) => {
                    return response.status === 200 && !result.isError
                },
            }),
            transformResponse: responseData => {
                const loadedreports = responseData.map(report => {
                    report.id = report._id
                    return report
                });
                return reportsAdapter.setAll(initialState, loadedreports)
            },
            providesTags: (result, error, arg) => {
                if (result?.ids) {
                    return [
                        { type: 'Securityreport', id: 'LIST' },
                        ...result.ids.map(id => ({ type: 'Securityreport', id }))
                    ]
                } else return [{ type: 'Securityreport', id: 'LIST' }]
            }
        }),
        // addNewreport: builder.mutation({
        //     query: initialreportData => ({
        //         url: '/reports',
        //         method: 'POST',
        //         body: {
        //             ...initialreportData,
        //         }
        //     }),
        //     invalidatesTags: [
        //         { type: 'Securityreport', id: "LIST" }
        //     ]
        // }),

        addNewreport: builder.mutation({
            query: (formData) => ({
                url: '/reports',
                method: 'POST',
                body: formData
            }),
            invalidatesTags: [
                { type: 'Securityreport', id: "LIST" }
            ]
        }),
        deletereport: builder.mutation({
            query: ({ id }) => ({
                url: `/reports`,
                method: 'DELETE',
                body: { id }
            }),
            invalidatesTags: (result, error, arg) => [
                { type: 'Securityreport', id: arg.id }
            ]
        }),
        
        uploadSop: builder.mutation({
            query: (formData) => ({
                url: '/sop/upload',
                method: 'POST',
                body: formData
            })
        }),
        auditReport: builder.mutation({
            query: (reportId) => ({
                url: `/sop/audit/${reportId}`,
                method: 'POST'
            })
        }),

    }),
})

export const {
    useGetReportsQuery,
    useAddNewreportMutation,
    useDeletereportMutation,
    useUploadSopMutation,
    useAuditReportMutation
} = reportsApiSlice

// returns the query result object
export const selectreportsResult = reportsApiSlice.endpoints.getReports.select()

// creates memoized selector
const selectreportsData = createSelector(
    selectreportsResult,
    reportsResult => reportsResult.data // normalized state object with ids & entities
)

//getSelectors creates these selectors and we rename them with aliases using destructuring
export const {
    selectAll: selectAllreports,
    selectById: selectreportById,
    selectIds: selectreportIds
    // Pass in a selector that returns the assignedtasks slice of state
} = reportsAdapter.getSelectors(state => selectreportsData(state) ?? initialState)