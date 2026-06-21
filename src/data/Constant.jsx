
export const RESPONDENT_OPTIONS = {
    first_respondent: { label: 'First Respondent', value: 'first_respondent' },
    second_respondent: { label: 'Second Respondent', value: 'second_respondent' },
    third_respondent: { label: 'Third Respondent', value: 'third_respondent' }
};
export const ALL_FIELD_OPTIONS = {
    contacted_us: {
        label: "Contacted Us",
        value: "contacted_us",
    },
    pcr_priority: {
        label: "PCR Priority",
        value: "pcr_priority",
    },
    pcr_et: {
        label: "PCR ET",
        value: "pcr_et",
    },
    call_type: {
        label: "Call Type",
        value: "call_type",
    },
    call_status: {
        label: "Call Status",
        value: "call_status",
    },
    category: {
        label: "Category",
        value: "category",
    },
    source: {
        label: "Source",
        value: "source",
    },
    comment: {
        label: "Comment",
        value: "comment",
    },
    // pcr_response: {
    //     label: "PCR Response",
    //     value: "pcr_response",
    // },
    // pcr_pt: {
    //     label: "PCR PT",
    //     value: "pcr_pt",
    // },
    next_calling_date: {
        label: "Next Calling Date",
        value: "next_calling_date",
    },
    call_duration: {
        label: "Call Duration",
        value: "call_duration",
    },
    call_time: {
        label: "Call Time",
        value: "call_time",
    },
    // pcr_prc: {
    //     label: "PCR PRC",
    //     value: "pcr_prc",
    // },
};
export const PCR_FIELD_OPTIONS = {
    pcr_response: { label: 'PCR Response', value: 'pcr_response' },
    pcr_pt: { label: 'PCR-PT', value: 'pcr_pt' },
    pcr_prc: { label: 'PCR PRC', value: 'pcr_prc' },
};
export const STATUSES = [
    "All",
    "Arranging Fund",
    "Awaiting Proposal Detail",
    "Awaiting Update From Senior",
    "Awaiting Update From Client",
    "Blocked My Number",
    "Client",
    "Declined The Call",
    "Did Not Receive",
    "Follow Up Later",
    "Having Grievances",
    "In-touch",
    "In-touch,But Not Receiving Few Days",
    "In-touch,But Today Did Not Receive",
    "Language Issue",
    "Left The Field/Trade",
    "Mediator/Liaisoner/Co-ordinator",
    "Negative Client",
    "No Current Proposal",
    "No Fees",
    "Not from this field",
    "Not Interested (NI)",
    "Not Reachable",
    "Not Responding",
    "Number Invalid",
    "Offsite Meeting Requested",
    "Planning To Visit",
    "Planning To Visit (NEW)",
    "Planning To Visit (OLD)",
    "Prospective Client",
    "Quotation Sent!",
    "Quotation Sent",
    "Referred To Senior",
    "Seeking For Investor",
    "Switch: Off",
    "Senior In-touch",
    "Shared Profile",
    "Shared Proposal",
    "Visiting Today",
    "Visited Today",
    "Visit Tomorrow",
    "Visit Postponed",
    "Was In-touch, But Currently Declining The Call",
    "NI-Post Profile Sharing",
];

export const DATA = [
    // {
    //     id: 135,
    //     priority: 1,
    //     question: "test question",
    //     option: {
    //         options: ["A", "B", "C", "D"],
    //     },
    //     scoring_rules: {
    //         rules: [
    //             {
    //                 respondent: "first_respondent",
    //                 statuses: [
    //                     {
    //                         status: "Not to call",
    //                         applied_fields: [
    //                             {
    //                                 fieldIndex: 1,
    //                                 fieldValue: "pcr_response",
    //                                 value: [2, 4, 6, 8],
    //                             },
    //                             {
    //                                 fieldIndex: 2,
    //                                 fieldValue: "pcr_pt",
    //                                 value: [1, 2, 3, 4],
    //                             },
    //                         ],
    //                     },
    //                     {
    //                         status: "Declined The Call",
    //                         applied_fields: [
    //                             {
    //                                 fieldIndex: 1,
    //                                 fieldValue: "pcr_response",
    //                                 value: [3, 5, 7, 9],
    //                             },
    //                             {
    //                                 fieldIndex: 2,
    //                                 fieldValue: "pcr_prc",
    //                                 value: [5, 6, 7, 9],
    //                             },
    //                         ],
    //                     },
    //                 ],
    //             },
    //             {
    //                 respondent: "second_respondent",
    //                 statuses: [
    //                     {
    //                         status: "Did Not Receive",
    //                         applied_fields: [
    //                             {
    //                                 fieldIndex: 1,
    //                                 fieldValue: "pcr_response",
    //                                 value: [1, 2, 3, 4],
    //                             },
    //                         ],
    //                     },
    //                 ],
    //             },
    //         ],
    //     },
    // },

    {
        id: 124,
        priority: 1,
        question: "How strong is the relationship with the client?",
        option: {
            options: [
                "Very Positive",
                "Positive",
                "Average",
                "New client",
            ],
        },
        scoring_rules: {
            rules: [
                {
                    respondent: "first_respondent",
                    statuses: [
                        {
                            status: "Awaiting Update From Senior",
                            applied_fields: [
                                {
                                    fieldIndex: 1,
                                    fieldValue: "pcr_response",
                                    value: [16, 8, 4, 0],
                                },
                            ],
                        },
                    ],
                },
                {
                    respondent: "second_respondent",
                    statuses: [
                        {
                            status: "Awaiting Update From Senior",
                            applied_fields: [
                                {
                                    fieldIndex: 1,
                                    fieldValue: "pcr_response",
                                    value: [16, 8, 4, 0],
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    },

    // {
    //     id: 123,
    //     priority: 1,
    //     question: "How long did you wait to get update from senior?",
    //     option: {
    //         options: [
    //             "<15 days → Immediate",
    //             "16–30 days → Fast",
    //             "31–45 days → Moderate",
    //             ">45 days → Slow",
    //         ],
    //     },
    //     scoring_rules: {
    //         rules: [
    //             {
    //                 respondent: "first_respondent",
    //                 statuses: [
    //                     {
    //                         status: "Awaiting Update From Senior",
    //                         applied_fields: [
    //                             {
    //                                 fieldIndex: 1,
    //                                 fieldValue: "pcr_response",
    //                                 value: [16, 8, 4, 0],
    //                             },
    //                         ],
    //                     },
    //                 ],
    //             },
    //             {
    //                 respondent: "second_respondent",
    //                 statuses: [
    //                     {
    //                         status: "Awaiting Update From Senior",
    //                         applied_fields: [
    //                             {
    //                                 fieldIndex: 1,
    //                                 fieldValue: "pcr_response",
    //                                 value: [16, 8, 4, 0],
    //                             },
    //                         ],
    //                     },
    //                 ],
    //             },
    //         ],
    //     },
    // },
];



