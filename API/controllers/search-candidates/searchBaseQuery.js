const SearchBaseQuery = `
SELECT 
   U.user_id,
   MAX(U.name) AS name,
   MAX(U.email) AS email,
   MAX(U.mobile) AS mobile,
   MAX(B.full_name) AS full_name,
   MAX(B.cur_location) AS cur_location,
   MAX(B.user_position) AS user_position,
   MAX(B.jobExpyears) AS user_exp_y,
   MAX(B.jobExpMonths) AS user_exp_m,
   MAX(B.cur_company) AS curr_company,
   MAX(B.pre_location) AS user_pre_locations,
   MAX(B.notice_period) AS notice_period,
   MAX(B.resume_upload) AS resume_upload,
   MAX(B.job_type) AS jobType,
   MAX(B.cur_salary) AS CurrSalary,
   MAX(U.updated_at) AS lastUpdated,
   GROUP_CONCAT(DISTINCT K.soft_name SEPARATOR ', ') AS skills,
   MAX(R.resume_text) AS resume_text,
   MAX(R.embedding) AS embedding
FROM users U
JOIN basic_details B ON U.user_id = B.users_id
LEFT JOIN skill_details K ON K.users_id = U.user_id
LEFT JOIN resumes R ON R.users_id = U.user_id
WHERE 1=1
GROUP BY U.user_id
`;
