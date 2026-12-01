const DB = require('../../config/db');

const {
    calculateRecruiterTrust
} = require('../../services/recruiterTrustService');


const UpdateJob = async (req, res) => {

    try {

        // =====================================================
        // 1. AUTHENTICATION
        // =====================================================

        const recruiter_id = req.user?.recruit_id;
        const com_id = req.user?.com_id;


        if (!recruiter_id) {

            return res.status(401).json({
                status: 401,
                message: 'Unauthorized recruiter'
            });

        }


        if (!com_id) {

            return res.status(400).json({
                status: 400,
                message: 'Company ID missing'
            });

        }


        // =====================================================
        // 2. GET RECRUITER / COMPANY INFORMATION
        // =====================================================

        const [[recruiter]] = await DB.execute(
            `
            SELECT
                RL.email,
                RL.com_id,
                AC.com_website
            FROM recruit_login RL
            LEFT JOIN add_company AC
                ON AC.recruiter_id = RL.recruit_id
            WHERE RL.recruit_id = ?
              AND RL.com_id = ?
            LIMIT 1
            `,
            [
                recruiter_id,
                com_id
            ]
        );


        if (!recruiter) {

            return res.status(404).json({
                status: 404,
                message: 'Recruiter not found'
            });

        }


        // =====================================================
        // 3. REQUEST DATA
        // =====================================================

        const {
            job_id,
            job_title,
            job_location,
            job_type,
            job_skill,
            job_category,
            company,
            last_date,
            job_Qual,
            job_level,
            job_expMin,
            job_expMax,
            Salary_type,
            min_salary,
            max_salary,
            job_des

        } = req.body;


        // =====================================================
        // 4. JOB ID VALIDATION
        // =====================================================

        if (!job_id) {

            return res.status(400).json({
                status: 400,
                message: 'Job ID is required for update'
            });

        }


        // =====================================================
        // 5. REQUIRED FIELD VALIDATION
        // Same required fields as PostAjob
        // =====================================================

        if (
            !job_title ||
            !job_location ||
            !job_type ||
            !job_category ||
            !company ||
            !last_date ||
            !job_Qual
        ) {

            return res.status(400).json({
                status: 400,
                message: 'Missing required fields'
            });

        }


        // =====================================================
        // 6. NUMERIC VALIDATION
        // =====================================================

        const formattedExpMin =
            job_expMin !== undefined &&
            job_expMin !== null &&
            job_expMin !== '' &&
            !isNaN(job_expMin)
                ? Number(job_expMin)
                : null;


        const formattedExpMax =
            job_expMax !== undefined &&
            job_expMax !== null &&
            job_expMax !== '' &&
            !isNaN(job_expMax)
                ? Number(job_expMax)
                : null;


        const formattedMinSalary =
            min_salary !== undefined &&
            min_salary !== null &&
            min_salary !== '' &&
            !isNaN(min_salary)
                ? Number(min_salary)
                : null;


        const formattedMaxSalary =
            max_salary !== undefined &&
            max_salary !== null &&
            max_salary !== '' &&
            !isNaN(max_salary)
                ? Number(max_salary)
                : null;


        // =====================================================
        // 7. INVALID NUMBER CHECK
        // =====================================================

        if (
            job_expMin !== undefined &&
            job_expMin !== null &&
            job_expMin !== '' &&
            isNaN(job_expMin)
        ) {

            return res.status(400).json({
                status: 400,
                message: 'Invalid minimum experience'
            });

        }


        if (
            job_expMax !== undefined &&
            job_expMax !== null &&
            job_expMax !== '' &&
            isNaN(job_expMax)
        ) {

            return res.status(400).json({
                status: 400,
                message: 'Invalid maximum experience'
            });

        }


        if (
            min_salary !== undefined &&
            min_salary !== null &&
            min_salary !== '' &&
            isNaN(min_salary)
        ) {

            return res.status(400).json({
                status: 400,
                message: 'Invalid minimum salary'
            });

        }


        if (
            max_salary !== undefined &&
            max_salary !== null &&
            max_salary !== '' &&
            isNaN(max_salary)
        ) {

            return res.status(400).json({
                status: 400,
                message: 'Invalid maximum salary'
            });

        }


        // =====================================================
        // 8. EXPERIENCE VALIDATION
        // =====================================================

        if (
            formattedExpMin !== null &&
            formattedExpMax !== null &&
            formattedExpMin > formattedExpMax
        ) {

            return res.status(400).json({
                status: 400,
                message:
                    'Minimum experience cannot exceed maximum'
            });

        }


        // =====================================================
        // 9. SALARY VALIDATION
        // =====================================================

        if (
            formattedMinSalary !== null &&
            formattedMaxSalary !== null &&
            formattedMinSalary > formattedMaxSalary
        ) {

            return res.status(400).json({
                status: 400,
                message:
                    'Minimum salary cannot exceed maximum'
            });

        }


        // =====================================================
        // 10. FORMAT SKILLS
        // =====================================================

        const formattedSkills =
            Array.isArray(job_skill)
                ? JSON.stringify(job_skill)
                : job_skill || null;


        // =====================================================
        // 11. CHECK JOB OWNERSHIP
        //
        // Very important:
        // Only the recruiter who owns this job AND belongs
        // to the same company can update it.
        // =====================================================

        const [[existingJob]] = await DB.execute(
            `
            SELECT
                job_id,
                recruiter_id,
                com_id
            FROM post_job
            WHERE job_id = ?
              AND recruiter_id = ?
              AND com_id = ?
            LIMIT 1
            `,
            [
                job_id,
                recruiter_id,
                com_id
            ]
        );


        if (!existingJob) {

            return res.status(404).json({
                status: 404,
                message:
                    'Job not found or you do not have permission to update this job'
            });

        }


        // =====================================================
        // 12. UPDATE JOB
        //
        // Do NOT update:
        // recruiter_id
        // com_id
        // created_at
        //
        // These should remain unchanged.
        // =====================================================

        const [result] = await DB.execute(
            `
            UPDATE post_job

            SET
                job_title = ?,
                job_location = ?,
                job_type = ?,
                job_skill = ?,
                job_category = ?,
                company = ?,
                last_date = ?,
                job_Qual = ?,
                job_level = ?,
                job_expMin = ?,
                job_expMax = ?,
                Salary_type = ?,
                min_salary = ?,
                max_salary = ?,
                job_des = ?,
                updated_at = CURRENT_TIMESTAMP

            WHERE job_id = ?
              AND recruiter_id = ?
              AND com_id = ?
            `,
            [

                job_title,

                job_location,

                job_type,

                formattedSkills,

                job_category,

                company,

                last_date,

                job_Qual,

                job_level,

                formattedExpMin,

                formattedExpMax,

                Salary_type || null,

                formattedMinSalary,

                formattedMaxSalary,

                job_des || null,

                job_id,

                recruiter_id,

                com_id

            ]
        );


        // =====================================================
        // 13. CHECK UPDATE RESULT
        // =====================================================

        if (result.affectedRows === 0) {

            return res.status(404).json({
                status: 404,
                message:
                    'Job not found or you do not have permission to update this job'
            });

        }


        // =====================================================
        // 14. RECRUITER TRUST
        // =====================================================

        try {

            await calculateRecruiterTrust({

                recruiterId:
                    recruiter_id,

                email:
                    recruiter?.email || '',

                website:
                    recruiter?.com_website || '',

                jdText:
                    job_des || ''

            });

        } catch (trustError) {

            console.error(
                'Recruiter trust calculation failed:',
                trustError
            );

            // Do not fail job update because trust calculation failed

        }


        // =====================================================
        // 15. ACTIVITY LOG
        // =====================================================

        await DB.execute(
            `
            INSERT INTO recruiter_activity
            (
                recruit_id,
                action,
                reference_id
            )
            VALUES (?, 'job_update', ?)
            `,
            [
                recruiter_id,
                job_id
            ]
        );


        // =====================================================
        // 16. RESPONSE
        // =====================================================

        return res.status(200).json({

            status: 200,

            success: true,

            message:
                'Job updated successfully.',

            job_id:
                job_id

        });


    } catch (error) {

        console.error(
            'Job update error:',
            error
        );


        return res.status(500).json({

            status: 500,

            success: false,

            message:
                'Server error while updating job.'

        });

    }

};


module.exports = {
    UpdateJob
};