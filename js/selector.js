// Supabase: lo maneja js/selector-sb.js (code_version 3 + relojes por foto).
// El trigger reject_old_code_version descarta cualquier escritura sin ellos.

// ========================================
// GLOBAL VARIABLES - Bodas de Plata Adrián & Ale
// ========================================
// Bodas de plata Adrián & Ale · 18 de diciembre de 2026.
// El índice histórico identifica la misma foto en localStorage y Supabase.
// Se conserva aunque se retire una toma o se sustituya por su versión editada.
const photoCatalog = [
  { "index": 1, "file": "img/primera-boda.webp" },
  { "index": 2, "file": "img/IMG_3185.webp" },
  { "index": 3, "file": "img/IMG_3186.webp" },
  { "index": 4, "file": "img/IMG_3187.webp" },
  { "index": 5, "file": "img/IMG_3188.webp" },
  { "index": 6, "file": "img/IMG_3189.webp" },
  { "index": 7, "file": "img/IMG_3190.webp" },
  { "index": 8, "file": "img/IMG_3191.webp" },
  { "index": 9, "file": "img/IMG_3192.webp" },
  { "index": 10, "file": "img/IMG_3193.webp" },
  { "index": 11, "file": "img/IMG_3194.webp" },
  { "index": 12, "file": "img/IMG_3195.webp" },
  { "index": 13, "file": "img/IMG_3196.webp" },
  { "index": 14, "file": "img/IMG_3197.webp" },
  { "index": 15, "file": "img/IMG_3198.webp" },
  { "index": 16, "file": "img/IMG_3199.webp" },
  { "index": 17, "file": "img/IMG_3200.webp" },
  { "index": 18, "file": "img/IMG_3202.webp" },
  { "index": 19, "file": "img/IMG_3203.webp" },
  { "index": 20, "file": "img/IMG_3204.webp" },
  { "index": 21, "file": "img/IMG_3205.webp" },
  { "index": 22, "file": "img/IMG_3206.webp" },
  { "index": 23, "file": "img/IMG_3207.webp" },
  { "index": 24, "file": "img/IMG_3208.webp" },
  { "index": 25, "file": "img/IMG_3209.webp" },
  { "index": 26, "file": "img/IMG_3210.webp" },
  { "index": 27, "file": "img/IMG_3211.webp" },
  { "index": 28, "file": "img/IMG_3212.webp" },
  { "index": 29, "file": "img/IMG_3213.webp" },
  { "index": 30, "file": "img/IMG_3214.webp" },
  { "index": 31, "file": "img/IMG_3215.webp" },
  { "index": 32, "file": "img/IMG_3216.webp" },
  { "index": 33, "file": "img/IMG_3217.webp" },
  { "index": 34, "file": "img/IMG_3218.webp" },
  { "index": 35, "file": "img/IMG_3219.webp" },
  { "index": 36, "file": "img/IMG_3220.webp" },
  { "index": 37, "file": "img/IMG_3221.webp" },
  { "index": 38, "file": "img/IMG_3222.webp" },
  { "index": 39, "file": "img/IMG_3223.webp" },
  { "index": 40, "file": "img/IMG_3224.webp" },
  { "index": 41, "file": "img/IMG_3225.webp" },
  { "index": 42, "file": "img/IMG_3226.webp" },
  { "index": 43, "file": "img/IMG_3227.webp" },
  { "index": 44, "file": "img/IMG_3228.webp" },
  { "index": 45, "file": "img/IMG_3229.webp" },
  { "index": 46, "file": "img/IMG_3230.webp" },
  { "index": 47, "file": "img/IMG_3231.webp" },
  { "index": 48, "file": "img/IMG_3232.webp" },
  { "index": 49, "file": "img/IMG_3233.webp" },
  { "index": 50, "file": "img/IMG_3234.webp" },
  { "index": 51, "file": "img/IMG_3235.webp" },
  { "index": 52, "file": "img/IMG_3236.webp" },
  { "index": 53, "file": "img/IMG_3237.webp" },
  { "index": 54, "file": "img/IMG_3238.webp" },
  { "index": 55, "file": "img/IMG_3239.webp" },
  { "index": 56, "file": "img/IMG_3240.webp" },
  { "index": 57, "file": "img/IMG_3241.webp" },
  { "index": 58, "file": "img/IMG_3242.webp" },
  { "index": 59, "file": "img/IMG_3243.webp" },
  { "index": 60, "file": "img/IMG_3244.webp" },
  { "index": 61, "file": "img/IMG_3245.webp" },
  { "index": 62, "file": "img/IMG_3246.webp" },
  { "index": 63, "file": "img/IMG_3247.webp" },
  { "index": 64, "file": "img/IMG_3248.webp" },
  { "index": 65, "file": "img/IMG_3249.webp" },
  { "index": 66, "file": "img/IMG_3250.webp" },
  { "index": 67, "file": "img/IMG_3251.webp" },
  { "index": 68, "file": "img/IMG_3252.webp" },
  { "index": 69, "file": "img/IMG_3253.webp" },
  { "index": 70, "file": "img/IMG_3254.webp" },
  { "index": 71, "file": "img/IMG_3255.webp" },
  { "index": 72, "file": "img/IMG_3256.webp" },
  { "index": 73, "file": "img/IMG_3257.webp" },
  { "index": 74, "file": "img/IMG_3258.webp" },
  { "index": 75, "file": "img/IMG_3259.webp" },
  { "index": 76, "file": "img/IMG_3260.webp" },
  { "index": 77, "file": "img/IMG_3261.webp" },
  { "index": 78, "file": "img/IMG_3262.webp" },
  { "index": 79, "file": "img/IMG_3263.webp" },
  { "index": 80, "file": "img/IMG_3264.webp" },
  { "index": 81, "file": "img/IMG_3265.webp" },
  { "index": 82, "file": "img/IMG_3266.webp" },
  { "index": 83, "file": "img/IMG_3267.webp" },
  { "index": 84, "file": "img/IMG_3268.webp" },
  { "index": 85, "file": "img/IMG_3269.webp" },
  { "index": 86, "file": "img/IMG_3270.webp" },
  { "index": 87, "file": "img/IMG_3271.webp" },
  { "index": 88, "file": "img/IMG_3272.webp" },
  { "index": 89, "file": "img/IMG_3273.webp" },
  { "index": 90, "file": "img/IMG_3274.webp" },
  { "index": 91, "file": "img/IMG_3275.webp" },
  { "index": 92, "file": "img/IMG_3276.webp" },
  { "index": 93, "file": "img/IMG_3277.webp" },
  { "index": 94, "file": "img/IMG_3278.webp" },
  { "index": 95, "file": "img/IMG_3279.webp" },
  { "index": 96, "file": "img/IMG_3280.webp" },
  { "index": 97, "file": "img/IMG_3281.webp" },
  { "index": 98, "file": "img/IMG_3282.webp" },
  { "index": 99, "file": "img/IMG_3283.webp" },
  { "index": 100, "file": "img/IMG_3284.webp" },
  { "index": 101, "file": "img/IMG_3285.webp" },
  { "index": 102, "file": "img/IMG_3286.webp" },
  { "index": 103, "file": "img/IMG_3287.webp" },
  { "index": 104, "file": "img/IMG_3288.webp" },
  { "index": 105, "file": "img/IMG_3289.webp" },
  { "index": 106, "file": "img/IMG_3290.webp" },
  { "index": 107, "file": "img/IMG_3291.webp" },
  { "index": 108, "file": "img/IMG_3292.webp" },
  { "index": 109, "file": "img/IMG_3293.webp" },
  { "index": 110, "file": "img/IMG_3294.webp" },
  { "index": 111, "file": "img/IMG_3295.webp" },
  { "index": 112, "file": "img/IMG_3296.webp" },
  { "index": 113, "file": "img/IMG_3297.webp" },
  { "index": 114, "file": "img/IMG_3298.webp" },
  { "index": 115, "file": "img/IMG_3299.webp" },
  { "index": 116, "file": "img/IMG_3300.webp" },
  { "index": 117, "file": "img/IMG_3301.webp" },
  { "index": 118, "file": "img/IMG_3302.webp" },
  { "index": 119, "file": "img/IMG_3303.webp" },
  { "index": 120, "file": "img/IMG_3304.webp" },
  { "index": 121, "file": "img/IMG_3305.webp" },
  { "index": 122, "file": "img/IMG_3306.webp" },
  { "index": 123, "file": "img/IMG_3307.webp" },
  { "index": 124, "file": "img/IMG_3308.webp" },
  { "index": 125, "file": "img/IMG_3309.webp" },
  { "index": 126, "file": "img/IMG_3310.webp" },
  { "index": 127, "file": "img/IMG_3311.webp" },
  { "index": 128, "file": "img/IMG_3312.webp" },
  { "index": 129, "file": "img/IMG_3313.webp" },
  { "index": 130, "file": "img/IMG_3314.webp" },
  { "index": 131, "file": "img/IMG_3315.webp" },
  { "index": 132, "file": "img/IMG_3316.webp" },
  { "index": 133, "file": "img/IMG_3317.webp" },
  { "index": 134, "file": "img/IMG_3318.webp" },
  { "index": 135, "file": "img/IMG_3319.webp" },
  { "index": 136, "file": "img/IMG_3320.webp" },
  { "index": 137, "file": "img/IMG_3321.webp" },
  { "index": 138, "file": "img/IMG_3322.webp" },
  { "index": 139, "file": "img/IMG_3323.webp" },
  { "index": 140, "file": "img/IMG_3324.webp" },
  { "index": 141, "file": "img/IMG_3325.webp" },
  { "index": 142, "file": "img/IMG_3326.webp" },
  { "index": 143, "file": "img/IMG_3327.webp" },
  { "index": 144, "file": "img/IMG_3328.webp" },
  { "index": 145, "file": "img/IMG_3329.webp" },
  { "index": 146, "file": "img/IMG_3330.webp" },
  { "index": 147, "file": "img/IMG_3331.webp" },
  { "index": 148, "file": "img/IMG_3332.webp" },
  { "index": 149, "file": "img/IMG_3333.webp" },
  { "index": 150, "file": "img/IMG_3334.webp" },
  { "index": 151, "file": "img/IMG_3335.webp" },
  { "index": 152, "file": "img/IMG_3336.webp" },
  { "index": 153, "file": "img/IMG_3337.webp" },
  { "index": 154, "file": "img/IMG_3338.webp" },
  { "index": 155, "file": "img/IMG_3339.webp" },
  { "index": 156, "file": "img/IMG_3340.webp" },
  { "index": 157, "file": "img/IMG_3341.webp" },
  { "index": 158, "file": "img/IMG_3342.webp" },
  { "index": 159, "file": "img/IMG_3343.webp" },
  { "index": 160, "file": "img/IMG_3344.webp" },
  { "index": 161, "file": "img/IMG_3345.webp" },
  { "index": 162, "file": "img/IMG_3346.webp" },
  { "index": 163, "file": "img/IMG_3347.webp" },
  { "index": 164, "file": "img/IMG_3348.webp" },
  { "index": 165, "file": "img/IMG_3349.webp" },
  { "index": 166, "file": "img/IMG_3350.webp" },
  { "index": 167, "file": "img/IMG_3351.webp" },
  { "index": 168, "file": "img/IMG_3352.webp" },
  { "index": 169, "file": "img/IMG_3353.webp" },
  { "index": 170, "file": "img/IMG_3354.webp" },
  { "index": 171, "file": "img/IMG_3355.webp" },
  { "index": 172, "file": "img/IMG_3356.webp" },
  { "index": 173, "file": "img/IMG_3357.webp" },
  { "index": 174, "file": "img/IMG_3358.webp" },
  { "index": 175, "file": "img/IMG_3359.webp" },
  { "index": 176, "file": "img/IMG_3360.webp" },
  { "index": 177, "file": "img/IMG_3361.webp" },
  { "index": 178, "file": "img/IMG_3362.webp" },
  { "index": 179, "file": "img/IMG_3363.webp" },
  { "index": 180, "file": "img/IMG_3364.webp" },
  { "index": 181, "file": "img/IMG_3365.webp" },
  { "index": 182, "file": "img/IMG_3366.webp" },
  { "index": 183, "file": "img/IMG_3367.webp" },
  { "index": 184, "file": "img/IMG_3368.webp" },
  { "index": 185, "file": "img/IMG_3369.webp" },
  { "index": 186, "file": "img/IMG_3370.webp" },
  { "index": 187, "file": "img/IMG_3371.webp" },
  { "index": 188, "file": "img/IMG_3372.webp" },
  { "index": 189, "file": "img/IMG_3373.webp" },
  { "index": 190, "file": "img/IMG_3374.webp" },
  { "index": 191, "file": "img/IMG_3375.webp" },
  { "index": 192, "file": "img/IMG_3376.webp" },
  { "index": 193, "file": "img/IMG_3377.webp" },
  { "index": 194, "file": "img/IMG_3378.webp" },
  { "index": 195, "file": "img/IMG_3379.webp" },
  { "index": 196, "file": "img/IMG_3380.webp" },
  { "index": 197, "file": "img/IMG_3381.webp" },
  { "index": 198, "file": "img/IMG_3382.webp" },
  { "index": 199, "file": "img/IMG_3383.webp" },
  { "index": 200, "file": "img/IMG_3384.webp" },
  { "index": 201, "file": "img/IMG_3385.webp" },
  { "index": 202, "file": "img/IMG_3386.webp" },
  { "index": 203, "file": "img/IMG_3387.webp" },
  { "index": 204, "file": "img/IMG_3388.webp" },
  { "index": 205, "file": "img/IMG_3389.webp" },
  { "index": 206, "file": "img/IMG_3390.webp" },
  { "index": 207, "file": "img/IMG_3391.webp" },
  { "index": 208, "file": "img/IMG_3392.webp" },
  { "index": 209, "file": "img/IMG_3393.webp" },
  { "index": 210, "file": "img/IMG_3394.webp" },
  { "index": 211, "file": "img/IMG_3395.webp" },
  { "index": 212, "file": "img/IMG_3396.webp" },
  { "index": 213, "file": "img/IMG_3397.webp" },
  { "index": 214, "file": "img/IMG_3398.webp" },
  { "index": 215, "file": "img/IMG_3399.webp" },
  { "index": 216, "file": "img/IMG_3400.webp" },
  { "index": 217, "file": "img/IMG_3401.webp" },
  { "index": 218, "file": "img/IMG_3402.webp" },
  { "index": 219, "file": "img/IMG_3403.webp" },
  { "index": 220, "file": "img/IMG_3404.webp" },
  { "index": 221, "file": "img/IMG_3405.webp" },
  { "index": 222, "file": "img/IMG_3406.webp" },
  { "index": 223, "file": "img/IMG_3407.webp" },
  { "index": 224, "file": "img/IMG_3408.webp" },
  { "index": 225, "file": "img/IMG_3409.webp" },
  { "index": 226, "file": "img/IMG_3410.webp" },
  { "index": 227, "file": "img/IMG_3411.webp" },
  { "index": 228, "file": "img/IMG_3412.webp" },
  { "index": 229, "file": "img/IMG_3413.webp" },
  { "index": 230, "file": "img/IMG_3414.webp" },
  { "index": 231, "file": "img/IMG_3415.webp" },
  { "index": 232, "file": "img/IMG_3416.webp" },
  { "index": 233, "file": "img/IMG_3417.webp" },
  { "index": 234, "file": "img/IMG_3418.webp" },
  { "index": 235, "file": "img/IMG_3419.webp" },
  { "index": 236, "file": "img/IMG_3420.webp" },
  { "index": 237, "file": "img/IMG_3421.webp" },
  { "index": 238, "file": "img/IMG_3422.webp" },
  { "index": 239, "file": "img/IMG_3423.webp" },
  { "index": 240, "file": "img/IMG_3424.webp" },
  { "index": 241, "file": "img/IMG_3425.webp" },
  { "index": 242, "file": "img/IMG_3426.webp" },
  { "index": 243, "file": "img/IMG_3427.webp" },
  { "index": 244, "file": "img/IMG_3428.webp" },
  { "index": 245, "file": "img/IMG_3429.webp" },
  { "index": 246, "file": "img/IMG_3430.webp" },
  { "index": 247, "file": "img/IMG_3431.webp" },
  { "index": 248, "file": "img/IMG_3432.webp" },
  { "index": 249, "file": "img/IMG_3433.webp" },
  { "index": 250, "file": "img/IMG_3434.webp" },
  { "index": 251, "file": "img/IMG_3435.webp" },
  { "index": 252, "file": "img/IMG_3436.webp" },
  { "index": 253, "file": "img/IMG_3437.webp" },
  { "index": 254, "file": "img/IMG_3438.webp" },
  { "index": 255, "file": "img/IMG_3439.webp" },
  { "index": 256, "file": "img/IMG_3440.webp" },
  { "index": 257, "file": "img/IMG_3441.webp" },
  { "index": 258, "file": "img/IMG_3442.webp" },
  { "index": 259, "file": "img/IMG_3443.webp" },
  { "index": 260, "file": "img/IMG_3444.webp" },
  { "index": 261, "file": "img/IMG_3445.webp" },
  { "index": 262, "file": "img/IMG_3446.webp" },
  { "index": 263, "file": "img/IMG_3447.webp" },
  { "index": 264, "file": "img/IMG_3448.webp" },
  { "index": 265, "file": "img/IMG_3449.webp" },
  { "index": 266, "file": "img/IMG_3450.webp" },
  { "index": 267, "file": "img/IMG_3451.webp" },
  { "index": 268, "file": "img/IMG_3452.webp" },
  { "index": 269, "file": "img/IMG_3453.webp" },
  { "index": 270, "file": "img/IMG_3454.webp" },
  { "index": 271, "file": "img/IMG_3455.webp" },
  { "index": 272, "file": "img/IMG_3456.webp" },
  { "index": 273, "file": "img/IMG_3457.webp" },
  { "index": 274, "file": "img/IMG_3458.webp" },
  { "index": 275, "file": "img/IMG_3459.webp" },
  { "index": 276, "file": "img/IMG_3460.webp" },
  { "index": 277, "file": "img/IMG_3461.webp" },
  { "index": 278, "file": "img/IMG_3462.webp" },
  { "index": 279, "file": "img/IMG_3463.webp" },
  { "index": 280, "file": "img/IMG_3464.webp" },
  { "index": 281, "file": "img/IMG_3465.webp" },
  { "index": 282, "file": "img/IMG_3466.webp" },
  { "index": 283, "file": "img/IMG_3467.webp" },
  { "index": 284, "file": "img/IMG_3468.webp" },
  { "index": 285, "file": "img/IMG_3469.webp" },
  { "index": 286, "file": "img/IMG_3470.webp" },
  { "index": 287, "file": "img/IMG_3471.webp" },
  { "index": 288, "file": "img/IMG_3472.webp" },
  { "index": 289, "file": "img/IMG_3473.webp" },
  { "index": 290, "file": "img/IMG_3474.webp" },
  { "index": 291, "file": "img/IMG_3475.webp" },
  { "index": 292, "file": "img/IMG_3476.webp" },
  { "index": 293, "file": "img/IMG_3477.webp" },
  { "index": 294, "file": "img/IMG_3478.webp" },
  { "index": 295, "file": "img/IMG_3479.webp" },
  { "index": 296, "file": "img/IMG_3480.webp" },
  { "index": 297, "file": "img/IMG_3481.webp" },
  { "index": 298, "file": "img/IMG_3482.webp" },
  { "index": 299, "file": "img/IMG_3483.webp" },
  { "index": 300, "file": "img/IMG_3485.webp" },
  { "index": 301, "file": "img/IMG_3486.webp" },
  { "index": 302, "file": "img/IMG_3487.webp" },
  { "index": 303, "file": "img/IMG_3488.webp" },
  { "index": 304, "file": "img/IMG_3489.webp" },
  { "index": 305, "file": "img/IMG_3490.webp" },
  { "index": 306, "file": "img/IMG_3491.webp" },
  { "index": 307, "file": "img/IMG_3492.webp" },
  { "index": 308, "file": "img/IMG_3493.webp" },
  { "index": 309, "file": "img/IMG_3494.webp" },
  { "index": 310, "file": "img/IMG_3495.webp" },
  { "index": 311, "file": "img/IMG_3496.webp" },
  { "index": 312, "file": "img/IMG_3497.webp" },
  { "index": 313, "file": "img/IMG_3498.webp" },
  { "index": 314, "file": "img/IMG_3499.webp" },
  { "index": 315, "file": "img/IMG_3500.webp" },
  { "index": 316, "file": "img/IMG_3501.webp" },
  { "index": 317, "file": "img/IMG_3502.webp" },
  { "index": 318, "file": "img/IMG_3503.webp" },
  { "index": 319, "file": "img/IMG_3504.webp" },
  { "index": 320, "file": "img/IMG_3505.webp" },
  { "index": 321, "file": "img/IMG_3506.webp" },
  { "index": 322, "file": "img/IMG_3507.webp" },
  { "index": 323, "file": "img/IMG_3508.webp" },
  { "index": 324, "file": "img/IMG_3509.webp" },
  { "index": 325, "file": "img/IMG_3510.webp" },
  { "index": 326, "file": "img/IMG_3511.webp" },
  { "index": 327, "file": "img/IMG_3512.webp" },
  { "index": 328, "file": "img/IMG_3513.webp" },
  { "index": 329, "file": "img/IMG_3514.webp" },
  { "index": 330, "file": "img/IMG_3515.webp" },
  { "index": 331, "file": "img/IMG_3516.webp" },
  { "index": 332, "file": "img/IMG_3517.webp" },
  { "index": 333, "file": "img/IMG_3518.webp" },
  { "index": 334, "file": "img/IMG_3519.webp" },
  { "index": 335, "file": "img/IMG_3520.webp" },
  { "index": 336, "file": "img/IMG_3521.webp" },
  { "index": 337, "file": "img/IMG_3522.webp" },
  { "index": 338, "file": "img/IMG_3523.webp" },
  { "index": 339, "file": "img/IMG_3524.webp" },
  { "index": 340, "file": "img/IMG_3525.webp" },
  { "index": 341, "file": "img/IMG_3526.webp" },
  { "index": 342, "file": "img/IMG_3527.webp" },
  { "index": 343, "file": "img/IMG_3528.webp" },
  { "index": 344, "file": "img/IMG_3529.webp" },
  { "index": 345, "file": "img/IMG_3530.webp" },
  { "index": 346, "file": "img/IMG_3531.webp" },
  { "index": 347, "file": "img/IMG_3532.webp" },
  { "index": 348, "file": "img/IMG_3533.webp" },
  { "index": 349, "file": "img/IMG_3534.webp" },
  { "index": 350, "file": "img/IMG_3535.webp" },
  { "index": 351, "file": "img/IMG_3536.webp" },
  { "index": 352, "file": "img/IMG_3537.webp" },
  { "index": 353, "file": "img/IMG_3538.webp" },
  { "index": 354, "file": "img/IMG_3539.webp" },
  { "index": 355, "file": "img/IMG_3540.webp" },
  { "index": 356, "file": "img/IMG_3541.webp" },
  { "index": 357, "file": "img/IMG_3542.webp" },
  { "index": 358, "file": "img/IMG_3543.webp" },
  { "index": 359, "file": "img/IMG_3544.webp" },
  { "index": 360, "file": "img/IMG_3545.webp" },
  { "index": 361, "file": "img/IMG_3546.webp" },
  { "index": 362, "file": "img/IMG_3547.webp" },
  { "index": 363, "file": "img/IMG_3548.webp" },
  { "index": 364, "file": "img/IMG_3549.webp" },
  { "index": 365, "file": "img/IMG_3550.webp" },
  { "index": 366, "file": "img/IMG_3551.webp" },
  { "index": 367, "file": "img/IMG_3552.webp" },
  { "index": 368, "file": "img/IMG_3553.webp" },
  { "index": 369, "file": "img/IMG_3554.webp" },
  { "index": 370, "file": "img/IMG_3555.webp" },
  { "index": 371, "file": "img/IMG_3556.webp" },
  { "index": 372, "file": "img/IMG_3557.webp" },
  { "index": 373, "file": "img/IMG_3558.webp" },
  { "index": 374, "file": "img/IMG_3559.webp" },
  { "index": 375, "file": "img/IMG_3560.webp" },
  { "index": 376, "file": "img/IMG_3561.webp" },
  { "index": 377, "file": "img/IMG_3562.webp" },
  { "index": 378, "file": "img/IMG_3563.webp" },
  { "index": 379, "file": "img/IMG_3564.webp" },
  { "index": 380, "file": "img/IMG_3565.webp" },
  { "index": 381, "file": "img/IMG_3566.webp" },
  { "index": 382, "file": "img/IMG_3567.webp" },
  { "index": 383, "file": "img/IMG_3568.webp" },
  { "index": 384, "file": "img/IMG_3569.webp" },
  { "index": 385, "file": "img/IMG_3570.webp" },
  { "index": 386, "file": "img/IMG_3571.webp" },
  { "index": 387, "file": "img/IMG_3572.webp" },
  { "index": 388, "file": "img/IMG_3573.webp" },
  { "index": 389, "file": "img/IMG_3574.webp" },
  { "index": 390, "file": "img/IMG_3575.webp" },
  { "index": 391, "file": "img/IMG_3576.webp" },
  { "index": 392, "file": "img/IMG_3577.webp" },
  { "index": 393, "file": "img/IMG_3578.webp" },
  { "index": 394, "file": "img/IMG_3579.webp" },
  { "index": 395, "file": "img/IMG_3580.webp" },
  { "index": 396, "file": "img/IMG_3581.webp" },
  { "index": 397, "file": "img/IMG_3582.webp" },
  { "index": 398, "file": "img/IMG_3583.webp" },
  { "index": 399, "file": "img/IMG_3584.webp" },
  { "index": 400, "file": "img/IMG_3585.webp" },
  { "index": 401, "file": "img/IMG_3586.webp" },
  { "index": 402, "file": "img/IMG_3587.webp" },
  { "index": 403, "file": "img/IMG_3588.webp" },
  { "index": 404, "file": "img/IMG_3589.webp" },
  { "index": 405, "file": "img/IMG_3590.webp" },
  { "index": 406, "file": "img/IMG_3591.webp" },
  { "index": 407, "file": "img/IMG_3592.webp" },
  { "index": 408, "file": "img/IMG_3593.webp" },
  { "index": 409, "file": "img/IMG_3594.webp" },
  { "index": 410, "file": "img/IMG_3595.webp" },
  { "index": 411, "file": "img/IMG_3596.webp" },
  { "index": 412, "file": "img/IMG_3597.webp" },
  { "index": 413, "file": "img/IMG_3598.webp" },
  { "index": 414, "file": "img/IMG_3599.webp" },
  { "index": 415, "file": "img/IMG_3600.webp" },
  { "index": 416, "file": "img/IMG_3601.webp" },
  { "index": 417, "file": "img/IMG_3602.webp" },
  { "index": 418, "file": "img/IMG_3603.webp" },
  { "index": 419, "file": "img/IMG_3604.webp" },
  { "index": 420, "file": "img/IMG_3605.webp" },
  { "index": 421, "file": "img/IMG_3606.webp" },
  { "index": 422, "file": "img/IMG_3607.webp" },
  { "index": 423, "file": "img/IMG_3608.webp" },
  { "index": 424, "file": "img/IMG_3609.webp" },
  { "index": 425, "file": "img/IMG_3610.webp" },
  { "index": 426, "file": "img/IMG_3611.webp" },
  { "index": 427, "file": "img/IMG_3612.webp" },
  { "index": 428, "file": "img/IMG_3613.webp" },
  { "index": 429, "file": "img/IMG_3614.webp" },
  { "index": 430, "file": "img/IMG_3615.webp" },
  { "index": 431, "file": "img/IMG_3616.webp" },
  { "index": 432, "file": "img/IMG_3617.webp" },
  { "index": 433, "file": "img/IMG_3618.webp" },
  { "index": 434, "file": "img/IMG_3619.webp" },
  { "index": 435, "file": "img/IMG_3620.webp" },
  { "index": 436, "file": "img/IMG_3621.webp" },
  { "index": 437, "file": "img/IMG_3622.webp" },
  { "index": 438, "file": "img/IMG_3623.webp" },
  { "index": 439, "file": "img/IMG_3624.webp" },
  { "index": 440, "file": "img/IMG_3625.webp" },
  { "index": 441, "file": "img/IMG_3626.webp" },
  { "index": 442, "file": "img/IMG_3627.webp" },
  { "index": 443, "file": "img/IMG_3628.webp" },
  { "index": 444, "file": "img/IMG_3629.webp" },
  { "index": 445, "file": "img/IMG_3630.webp" },
  { "index": 446, "file": "img/IMG_3631.webp" },
  { "index": 447, "file": "img/IMG_3632.webp" },
  { "index": 448, "file": "img/IMG_3633.webp" },
  { "index": 449, "file": "img/IMG_3634.webp" },
  { "index": 450, "file": "img/IMG_3635.webp" },
  { "index": 451, "file": "img/IMG_3636.webp" },
  { "index": 452, "file": "img/IMG_3637.webp" },
  { "index": 453, "file": "img/IMG_3638.webp" },
  { "index": 454, "file": "img/IMG_3639.webp" },
  { "index": 455, "file": "img/IMG_3640.webp" },
  { "index": 456, "file": "img/IMG_3641.webp" },
  { "index": 457, "file": "img/IMG_3642.webp" },
  { "index": 458, "file": "img/IMG_3643.webp" },
  { "index": 459, "file": "img/IMG_3644.webp" },
  { "index": 460, "file": "img/IMG_3645.webp" },
  { "index": 461, "file": "img/IMG_3646.webp" },
  { "index": 462, "file": "img/IMG_3647.webp" },
  { "index": 463, "file": "img/IMG_3648.webp" },
  { "index": 464, "file": "img/IMG_3649.webp" },
  { "index": 465, "file": "img/IMG_3650.webp" },
  { "index": 466, "file": "img/IMG_3651.webp" },
  { "index": 467, "file": "img/IMG_3652.webp" },
  { "index": 468, "file": "img/IMG_3653.webp" },
  { "index": 469, "file": "img/IMG_3654.webp" },
  { "index": 470, "file": "img/IMG_3655.webp" },
  { "index": 471, "file": "img/IMG_3656.webp" },
  { "index": 472, "file": "img/IMG_3657.webp" },
  { "index": 473, "file": "img/IMG_3658.webp" },
  { "index": 474, "file": "img/IMG_3659.webp" },
  { "index": 475, "file": "img/IMG_3660.webp" },
  { "index": 476, "file": "img/IMG_3661.webp" },
  { "index": 477, "file": "img/IMG_3662.webp" },
  { "index": 478, "file": "img/IMG_3663.webp" },
  { "index": 479, "file": "img/IMG_3664.webp" },
  { "index": 480, "file": "img/IMG_3665.webp" },
  { "index": 481, "file": "img/IMG_3666.webp" },
  { "index": 482, "file": "img/IMG_3667.webp" },
  { "index": 483, "file": "img/IMG_3668.webp" },
  { "index": 484, "file": "img/IMG_3669.webp" },
  { "index": 485, "file": "img/IMG_3670.webp" },
  { "index": 486, "file": "img/IMG_3671.webp" },
  { "index": 487, "file": "img/IMG_3672.webp" },
  { "index": 488, "file": "img/IMG_3673.webp" },
  { "index": 489, "file": "img/IMG_3674.webp" },
  { "index": 490, "file": "img/IMG_3675.webp" },
  { "index": 491, "file": "img/IMG_3676.webp" },
  { "index": 492, "file": "img/IMG_3677.webp" },
  { "index": 493, "file": "img/IMG_3678.webp" },
  { "index": 494, "file": "img/IMG_3679.webp" },
  { "index": 495, "file": "img/IMG_3680.webp" },
  { "index": 496, "file": "img/IMG_3681.webp" },
  { "index": 497, "file": "img/IMG_3682.webp" },
  { "index": 498, "file": "img/IMG_3683.webp" },
  { "index": 499, "file": "img/IMG_3684.webp" },
  { "index": 500, "file": "img/IMG_3685.webp" },
  { "index": 501, "file": "img/IMG_3686.webp" },
  { "index": 502, "file": "img/IMG_3687.webp" },
  { "index": 503, "file": "img/IMG_3688.webp" },
  { "index": 504, "file": "img/IMG_3689.webp" },
  { "index": 505, "file": "img/IMG_3690.webp" },
  { "index": 506, "file": "img/IMG_3691.webp" },
  { "index": 507, "file": "img/IMG_3692.webp" },
  { "index": 508, "file": "img/IMG_3693.webp" },
  { "index": 509, "file": "img/IMG_3694.webp" },
  { "index": 510, "file": "img/IMG_3695.webp" },
  { "index": 511, "file": "img/IMG_3696.webp" },
  { "index": 512, "file": "img/IMG_3697.webp" },
  { "index": 513, "file": "img/IMG_3698.webp" },
  { "index": 514, "file": "img/IMG_3699.webp" },
  { "index": 515, "file": "img/IMG_3700.webp" },
  { "index": 516, "file": "img/IMG_3701.webp" },
  { "index": 517, "file": "img/IMG_3702.webp" },
  { "index": 518, "file": "img/IMG_3703.webp" },
  { "index": 519, "file": "img/IMG_3704.webp" },
  { "index": 520, "file": "img/IMG_3705.webp" },
  { "index": 521, "file": "img/IMG_3706.webp" },
  { "index": 522, "file": "img/IMG_3707.webp" },
  { "index": 523, "file": "img/IMG_3708.webp" },
  { "index": 524, "file": "img/IMG_3709.webp" },
  { "index": 525, "file": "img/IMG_3710.webp" },
  { "index": 526, "file": "img/IMG_3711.webp" },
  { "index": 527, "file": "img/IMG_3712.webp" },
  { "index": 528, "file": "img/IMG_3713.webp" },
  { "index": 529, "file": "img/IMG_3714.webp" },
  { "index": 530, "file": "img/IMG_3715.webp" },
  { "index": 531, "file": "img/IMG_3716.webp" },
  { "index": 532, "file": "img/IMG_3717.webp" },
  { "index": 533, "file": "img/IMG_3718.webp" },
  { "index": 534, "file": "img/IMG_3719.webp" },
  { "index": 535, "file": "img/IMG_3720.webp" },
  { "index": 536, "file": "img/IMG_3721.webp" },
  { "index": 537, "file": "img/IMG_3722.webp" },
  { "index": 538, "file": "img/IMG_3723.webp" },
  { "index": 539, "file": "img/IMG_3724.webp" },
  { "index": 540, "file": "img/IMG_3725.webp" },
  { "index": 541, "file": "img/IMG_3726.webp" },
  { "index": 542, "file": "img/IMG_3727.webp" },
  { "index": 543, "file": "img/IMG_3728.webp" },
  { "index": 544, "file": "img/IMG_3729.webp" },
  { "index": 545, "file": "img/IMG_3730.webp" },
  { "index": 546, "file": "img/IMG_3731.webp" },
  { "index": 547, "file": "img/IMG_3732.webp" },
  { "index": 548, "file": "img/IMG_3733.webp" },
  { "index": 549, "file": "img/IMG_3734.webp" },
  { "index": 550, "file": "img/IMG_3735.webp" },
  { "index": 551, "file": "img/IMG_3736.webp" },
  { "index": 552, "file": "img/IMG_3737.webp" },
  { "index": 553, "file": "img/IMG_3738.webp" },
  { "index": 554, "file": "img/IMG_3739.webp" },
  { "index": 555, "file": "img/IMG_3740.webp" },
  { "index": 556, "file": "img/IMG_3741.webp" },
  { "index": 557, "file": "img/IMG_3742.webp" },
  { "index": 558, "file": "img/IMG_3743.webp" },
  { "index": 559, "file": "img/IMG_3744.webp" },
  { "index": 560, "file": "img/IMG_3745.webp" },
  { "index": 561, "file": "img/IMG_3746.webp" },
  { "index": 562, "file": "img/IMG_3747.webp" },
  { "index": 563, "file": "img/IMG_3748.webp" },
  { "index": 564, "file": "img/IMG_3749.webp" },
  { "index": 565, "file": "img/IMG_3750.webp" },
  { "index": 566, "file": "img/IMG_3751.webp" },
  { "index": 567, "file": "img/IMG_3752.webp" },
  { "index": 568, "file": "img/IMG_3753.webp" },
  { "index": 569, "file": "img/IMG_3754.webp" },
  { "index": 570, "file": "img/IMG_3755.webp" },
  { "index": 571, "file": "img/IMG_3756.webp" },
  { "index": 572, "file": "img/IMG_3757.webp" },
  { "index": 573, "file": "img/IMG_3758.webp" },
  { "index": 574, "file": "img/IMG_3759.webp" },
  { "index": 575, "file": "img/IMG_3760.webp" },
  { "index": 576, "file": "img/IMG_3761.webp" },
  { "index": 577, "file": "img/IMG_3762.webp" },
  { "index": 578, "file": "img/IMG_3763.webp" },
  { "index": 579, "file": "img/IMG_3764.webp" },
  { "index": 580, "file": "img/IMG_3765.webp" },
  { "index": 581, "file": "img/IMG_3766.webp" },
  { "index": 582, "file": "img/IMG_3767.webp" },
  { "index": 583, "file": "img/IMG_3768.webp" },
  { "index": 584, "file": "img/IMG_3769.webp" },
  { "index": 585, "file": "img/IMG_3770.webp" },
  { "index": 586, "file": "img/IMG_3771.webp" },
  { "index": 587, "file": "img/IMG_3772.webp" },
  { "index": 588, "file": "img/IMG_3773.webp" },
  { "index": 589, "file": "img/IMG_3774.webp" },
  { "index": 590, "file": "img/IMG_3775.webp" },
  { "index": 591, "file": "img/IMG_3776.webp" },
  { "index": 592, "file": "img/IMG_3777.webp" },
  { "index": 593, "file": "img/IMG_3778.webp" },
  { "index": 594, "file": "img/IMG_3779.webp" },
  { "index": 595, "file": "img/IMG_3780.webp" },
  { "index": 596, "file": "img/IMG_3781.webp" },
  { "index": 597, "file": "img/IMG_3782.webp" },
  { "index": 598, "file": "img/IMG_3783.webp" },
  { "index": 599, "file": "img/IMG_3784.webp" },
  { "index": 600, "file": "img/IMG_3785.webp" },
  { "index": 601, "file": "img/IMG_3786.webp" },
  { "index": 602, "file": "img/IMG_3787.webp" },
  { "index": 603, "file": "img/IMG_3788.webp" },
  { "index": 604, "file": "img/IMG_3789.webp" },
  { "index": 605, "file": "img/IMG_3790.webp" },
  { "index": 606, "file": "img/IMG_3791.webp" },
  { "index": 607, "file": "img/IMG_3792.webp" },
  { "index": 608, "file": "img/IMG_3793.webp" },
  { "index": 609, "file": "img/IMG_3794.webp" },
  { "index": 610, "file": "img/IMG_3795.webp" },
  { "index": 611, "file": "img/IMG_3796.webp" },
  { "index": 612, "file": "img/IMG_3797.webp" },
  { "index": 613, "file": "img/IMG_3798.webp" },
  { "index": 614, "file": "img/IMG_3799.webp" },
  { "index": 615, "file": "img/IMG_3800.webp" },
  { "index": 616, "file": "img/IMG_3801.webp" },
  { "index": 617, "file": "img/IMG_3802.webp" },
  { "index": 618, "file": "img/IMG_3803.webp" },
  { "index": 619, "file": "img/IMG_3804.webp" },
  { "index": 620, "file": "img/IMG_3805.webp" },
  { "index": 621, "file": "img/IMG_3806.webp" },
  { "index": 622, "file": "img/IMG_3807.webp" },
  { "index": 623, "file": "img/IMG_3808.webp" },
  { "index": 624, "file": "img/IMG_3809.webp" },
  { "index": 625, "file": "img/IMG_3810.webp" },
  { "index": 626, "file": "img/IMG_3811.webp" },
  { "index": 627, "file": "img/IMG_3812.webp" },
  { "index": 628, "file": "img/IMG_3813.webp" },
  { "index": 629, "file": "img/IMG_3814.webp" },
  { "index": 630, "file": "img/IMG_3815.webp" },
  { "index": 631, "file": "img/IMG_3816.webp" },
  { "index": 632, "file": "img/IMG_3817.webp" },
  { "index": 633, "file": "img/IMG_3818.webp" },
  { "index": 634, "file": "img/IMG_3819.webp" },
  { "index": 635, "file": "img/IMG_3820.webp" },
  { "index": 636, "file": "img/IMG_3821.webp" },
  { "index": 637, "file": "img/IMG_3822.webp" },
  { "index": 638, "file": "img/IMG_3823.webp" },
  { "index": 639, "file": "img/IMG_3824.webp" },
  { "index": 640, "file": "img/IMG_3825.webp" },
  { "index": 641, "file": "img/IMG_3826.webp" },
  { "index": 642, "file": "img/IMG_3827.webp" },
  { "index": 643, "file": "img/IMG_3828.webp" },
  { "index": 644, "file": "img/IMG_3829.webp" },
  { "index": 645, "file": "img/IMG_3830.webp" },
  { "index": 646, "file": "img/IMG_3831.webp" },
  { "index": 647, "file": "img/IMG_3832.webp" },
  { "index": 648, "file": "img/IMG_3833.webp" },
  { "index": 649, "file": "img/IMG_3834.webp" },
  { "index": 650, "file": "img/IMG_3835.webp" },
  { "index": 651, "file": "img/IMG_3836.webp" },
  { "index": 652, "file": "img/IMG_3837.webp" },
  { "index": 653, "file": "img/IMG_3838.webp" },
  { "index": 654, "file": "img/IMG_3839.webp" },
  { "index": 655, "file": "img/IMG_3840.webp" },
  { "index": 656, "file": "img/IMG_3841.webp" },
  { "index": 657, "file": "img/IMG_3842.webp" },
  { "index": 658, "file": "img/IMG_3843.webp" },
  { "index": 659, "file": "img/IMG_3844.webp" },
  { "index": 660, "file": "img/IMG_3845.webp" },
  { "index": 661, "file": "img/IMG_3846.webp" },
  { "index": 662, "file": "img/IMG_3847.webp" },
  { "index": 663, "file": "img/IMG_3848.webp" },
  { "index": 664, "file": "img/IMG_3849.webp" },
  { "index": 665, "file": "img/IMG_3850.webp" },
  { "index": 666, "file": "img/IMG_3851.webp" },
  { "index": 667, "file": "img/IMG_3852.webp" },
  { "index": 668, "file": "img/IMG_3853.webp" },
  { "index": 669, "file": "img/IMG_3854.webp" },
  { "index": 670, "file": "img/IMG_3855.webp" },
  { "index": 671, "file": "img/IMG_3856.webp" },
  { "index": 672, "file": "img/IMG_3857.webp" },
  { "index": 673, "file": "img/IMG_3858.webp" },
  { "index": 674, "file": "img/IMG_3859.webp" },
  { "index": 675, "file": "img/IMG_3860.webp" },
  { "index": 676, "file": "img/IMG_3861.webp" },
  { "index": 677, "file": "img/IMG_3862.webp" },
  { "index": 678, "file": "img/IMG_3863.webp" },
  { "index": 679, "file": "img/IMG_3864.webp" },
  { "index": 680, "file": "img/IMG_3865.webp" },
  { "index": 681, "file": "img/IMG_3866.webp" },
  { "index": 682, "file": "img/IMG_3867.webp" },
  { "index": 683, "file": "img/IMG_3868.webp" },
  { "index": 684, "file": "img/IMG_3869.webp" },
  { "index": 685, "file": "img/IMG_3870.webp" },
  { "index": 686, "file": "img/IMG_3871.webp" },
  { "index": 687, "file": "img/IMG_3872.webp" },
  { "index": 688, "file": "img/IMG_3873.webp" },
  { "index": 689, "file": "img/IMG_3874.webp" },
  { "index": 690, "file": "img/IMG_3875.webp" },
  { "index": 691, "file": "img/IMG_3876.webp" },
  { "index": 692, "file": "img/IMG_3877.webp" },
  { "index": 693, "file": "img/IMG_3878.webp" },
  { "index": 694, "file": "img/IMG_3879.webp" },
  { "index": 695, "file": "img/IMG_3880.webp" },
  { "index": 696, "file": "img/IMG_3881.webp" },
  { "index": 697, "file": "img/IMG_3882.webp" },
  { "index": 698, "file": "img/IMG_3883.webp" },
  { "index": 699, "file": "img/IMG_3884.webp" },
  { "index": 700, "file": "img/IMG_3885.webp" },
  { "index": 701, "file": "img/IMG_3886.webp" },
  { "index": 702, "file": "img/IMG_3887.webp" },
  { "index": 703, "file": "img/IMG_3888.webp" },
  { "index": 704, "file": "img/IMG_3889.webp" },
  { "index": 705, "file": "img/IMG_3890.webp" },
  { "index": 706, "file": "img/IMG_3891.webp" },
  { "index": 707, "file": "img/IMG_3892.webp" },
  { "index": 708, "file": "img/IMG_3893.webp" },
  { "index": 709, "file": "img/IMG_3894.webp" },
  { "index": 710, "file": "img/IMG_3895.webp" },
  { "index": 711, "file": "img/IMG_3896.webp" },
  { "index": 712, "file": "img/IMG_3897.webp" },
  { "index": 713, "file": "img/IMG_3898.webp" },
  { "index": 714, "file": "img/IMG_3899.webp" },
  { "index": 715, "file": "img/IMG_3900.webp" },
  { "index": 716, "file": "img/IMG_3901.webp" },
  { "index": 717, "file": "img/IMG_3902.webp" },
  { "index": 718, "file": "img/IMG_3903.webp" },
  { "index": 719, "file": "img/IMG_3904.webp" },
  { "index": 720, "file": "img/IMG_3905.webp" },
  { "index": 721, "file": "img/IMG_3906.webp" },
  { "index": 722, "file": "img/IMG_3907.webp" },
  { "index": 723, "file": "img/IMG_3908.webp" },
  { "index": 724, "file": "img/IMG_3909.webp" },
  { "index": 725, "file": "img/IMG_3910.webp" },
  { "index": 726, "file": "img/IMG_3911.webp" },
  { "index": 727, "file": "img/IMG_3912.webp" },
  { "index": 728, "file": "img/IMG_3913.webp" },
  { "index": 729, "file": "img/IMG_3914.webp" },
  { "index": 730, "file": "img/IMG_3915.webp" },
  { "index": 731, "file": "img/IMG_3916.webp" },
  { "index": 732, "file": "img/IMG_3917.webp" },
  { "index": 733, "file": "img/IMG_3918.webp" },
  { "index": 734, "file": "img/IMG_3919.webp" },
  { "index": 735, "file": "img/IMG_3920.webp" },
  { "index": 736, "file": "img/IMG_3921.webp" },
  { "index": 737, "file": "img/IMG_3922.webp" },
  { "index": 738, "file": "img/IMG_3923.webp" },
  { "index": 739, "file": "img/IMG_3924.webp" },
  { "index": 740, "file": "img/IMG_3925.webp" },
  { "index": 741, "file": "img/IMG_3926.webp" },
  { "index": 742, "file": "img/IMG_3927.webp" },
  { "index": 743, "file": "img/IMG_3928.webp" },
  { "index": 744, "file": "img/IMG_3929.webp" },
  { "index": 745, "file": "img/IMG_3930.webp" },
  { "index": 746, "file": "img/IMG_3931.webp" },
  { "index": 747, "file": "img/IMG_3932.webp" },
  { "index": 748, "file": "img/IMG_3933.webp" },
  { "index": 749, "file": "img/IMG_3934.webp" },
  { "index": 750, "file": "img/IMG_3935.webp" },
  { "index": 751, "file": "img/IMG_3936.webp" },
  { "index": 752, "file": "img/IMG_3937.webp" },
  { "index": 753, "file": "img/IMG_3938.webp" },
  { "index": 754, "file": "img/IMG_3939.webp" },
  { "index": 755, "file": "img/IMG_3940.webp" },
  { "index": 756, "file": "img/IMG_3941.webp" },
  { "index": 757, "file": "img/IMG_3942.webp" },
  { "index": 758, "file": "img/IMG_3943.webp" },
  { "index": 759, "file": "img/IMG_3944.webp" },
  { "index": 760, "file": "img/IMG_3945.webp" },
  { "index": 761, "file": "img/IMG_3946.webp" },
  { "index": 762, "file": "img/IMG_3947.webp" },
  { "index": 763, "file": "img/IMG_3948.webp" },
  { "index": 764, "file": "img/IMG_3949.webp" },
  { "index": 765, "file": "img/IMG_3950.webp" },
  { "index": 766, "file": "img/IMG_3951.webp" },
  { "index": 767, "file": "img/IMG_3952.webp" },
  { "index": 768, "file": "img/IMG_3953.webp" },
  { "index": 769, "file": "img/IMG_3954.webp" },
  { "index": 770, "file": "img/IMG_3955.webp" },
  { "index": 771, "file": "img/IMG_3956.webp" },
  { "index": 772, "file": "img/IMG_3957.webp" },
  { "index": 773, "file": "img/IMG_3958.webp" },
  { "index": 774, "file": "img/IMG_3959.webp" },
  { "index": 775, "file": "img/IMG_3960.webp" },
  { "index": 776, "file": "img/IMG_3961.webp" },
  { "index": 777, "file": "img/IMG_3962.webp" },
  { "index": 778, "file": "img/IMG_3963.webp" },
  { "index": 779, "file": "img/IMG_3964.webp" },
  { "index": 780, "file": "img/IMG_3965.webp" },
  { "index": 781, "file": "img/IMG_3966.webp" },
  { "index": 782, "file": "img/IMG_3967.webp" },
  { "index": 783, "file": "img/IMG_3968.webp" },
  { "index": 784, "file": "img/IMG_3969.webp" },
  { "index": 785, "file": "img/IMG_3970.webp" },
  { "index": 786, "file": "img/IMG_3971.webp" },
  { "index": 787, "file": "img/IMG_3972.webp" },
  { "index": 788, "file": "img/IMG_3973.webp" },
  { "index": 789, "file": "img/IMG_3974.webp" },
  { "index": 790, "file": "img/IMG_3975.webp" },
  { "index": 791, "file": "img/IMG_3976.webp" },
  { "index": 792, "file": "img/IMG_3977.webp" },
  { "index": 793, "file": "img/IMG_3978.webp" },
  { "index": 794, "file": "img/IMG_3979.webp" },
  { "index": 795, "file": "img/IMG_3980.webp" },
  { "index": 796, "file": "img/IMG_3981.webp" },
  { "index": 797, "file": "img/IMG_3982.webp" },
  { "index": 798, "file": "img/IMG_3983.webp" },
  { "index": 799, "file": "img/IMG_3984.webp" },
  { "index": 800, "file": "img/IMG_3985.webp" },
  { "index": 801, "file": "img/IMG_3986.webp" },
  { "index": 802, "file": "img/IMG_3987.webp" },
  { "index": 803, "file": "img/IMG_3988.webp" },
  { "index": 804, "file": "img/IMG_3989.webp" },
  { "index": 805, "file": "img/IMG_3990.webp" },
  { "index": 806, "file": "img/IMG_3991.webp" },
  { "index": 807, "file": "img/IMG_3992.webp" },
  { "index": 808, "file": "img/IMG_3993.webp" },
  { "index": 809, "file": "img/IMG_3994.webp" },
  { "index": 810, "file": "img/IMG_3995.webp" },
  { "index": 811, "file": "img/IMG_3996.webp" },
  { "index": 812, "file": "img/IMG_3997.webp" },
  { "index": 813, "file": "img/IMG_3998.webp" },
  { "index": 814, "file": "img/IMG_3999.webp" },
  { "index": 815, "file": "img/IMG_4000.webp" },
  { "index": 816, "file": "img/IMG_4001.webp" },
  { "index": 817, "file": "img/IMG_4002.webp" },
  { "index": 818, "file": "img/IMG_4003.webp" },
  { "index": 819, "file": "img/IMG_4004.webp" },
  { "index": 820, "file": "img/IMG_4005.webp" },
  { "index": 821, "file": "img/IMG_4006.webp" },
  { "index": 822, "file": "img/IMG_4007.webp" },
  { "index": 823, "file": "img/IMG_4008.webp" },
  { "index": 824, "file": "img/IMG_4009.webp" },
  { "index": 825, "file": "img/IMG_4010.webp" },
  { "index": 826, "file": "img/IMG_4011.webp" },
  { "index": 827, "file": "img/IMG_4012.webp" },
  { "index": 828, "file": "img/IMG_4013.webp" },
  { "index": 829, "file": "img/IMG_4014.webp" },
  { "index": 830, "file": "img/IMG_4015.webp" },
  { "index": 831, "file": "img/IMG_4016.webp" },
  { "index": 832, "file": "img/IMG_4017.webp" },
  { "index": 833, "file": "img/IMG_4018.webp" },
  { "index": 834, "file": "img/IMG_4019.webp" },
  { "index": 835, "file": "img/IMG_4020.webp" },
  { "index": 836, "file": "img/IMG_4021.webp" },
  { "index": 837, "file": "img/IMG_4022.webp" },
  { "index": 838, "file": "img/IMG_4023.webp" },
  { "index": 839, "file": "img/IMG_4024.webp" },
  { "index": 840, "file": "img/IMG_4025.webp" },
  { "index": 841, "file": "img/IMG_4026.webp" },
  { "index": 842, "file": "img/IMG_4027.webp" },
  { "index": 843, "file": "img/IMG_4028.webp" },
  { "index": 844, "file": "img/IMG_4029.webp" },
  { "index": 845, "file": "img/IMG_4030.webp" },
  { "index": 846, "file": "img/IMG_4031.webp" },
  { "index": 847, "file": "img/IMG_4032.webp" },
  { "index": 848, "file": "img/IMG_4033.webp" },
  { "index": 849, "file": "img/IMG_4034.webp" },
  { "index": 850, "file": "img/IMG_4035.webp" },
  { "index": 851, "file": "img/IMG_4036.webp" },
  { "index": 852, "file": "img/IMG_4037.webp" },
  { "index": 853, "file": "img/IMG_4038.webp" },
  { "index": 854, "file": "img/IMG_4039.webp" },
  { "index": 855, "file": "img/IMG_4040.webp" },
  { "index": 856, "file": "img/IMG_4041.webp" },
  { "index": 857, "file": "img/IMG_4042.webp" },
  { "index": 858, "file": "img/IMG_4043.webp" },
  { "index": 859, "file": "img/IMG_4044.webp" },
  { "index": 860, "file": "img/IMG_4045.webp" },
  { "index": 861, "file": "img/IMG_4046.webp" },
  { "index": 862, "file": "img/IMG_4047.webp" },
  { "index": 863, "file": "img/IMG_4048.webp" },
  { "index": 864, "file": "img/IMG_4049.webp" },
  { "index": 865, "file": "img/IMG_4050.webp" },
  { "index": 866, "file": "img/IMG_4051.webp" },
  { "index": 867, "file": "img/IMG_4052.webp" },
  { "index": 868, "file": "img/IMG_4053.webp" },
  { "index": 869, "file": "img/IMG_4054.webp" },
  { "index": 870, "file": "img/IMG_4055.webp" },
  { "index": 871, "file": "img/IMG_4056.webp" },
  { "index": 872, "file": "img/IMG_4057.webp" },
  { "index": 873, "file": "img/IMG_4058.webp" },
  { "index": 874, "file": "img/IMG_4059.webp" },
  { "index": 875, "file": "img/IMG_4060.webp" },
  { "index": 876, "file": "img/IMG_4061.webp" },
  { "index": 877, "file": "img/IMG_4062.webp" },
  { "index": 878, "file": "img/IMG_4063.webp" },
  { "index": 879, "file": "img/IMG_4064.webp" },
  { "index": 880, "file": "img/IMG_4065.webp" },
  { "index": 881, "file": "img/IMG_4066.webp" },
  { "index": 882, "file": "img/IMG_4067.webp" },
  { "index": 883, "file": "img/IMG_4068.webp" },
  { "index": 884, "file": "img/IMG_4069.webp" },
  { "index": 885, "file": "img/IMG_4070.webp" },
  { "index": 886, "file": "img/IMG_4071.webp" },
  { "index": 887, "file": "img/IMG_4072.webp" },
  { "index": 888, "file": "img/IMG_4073.webp" },
  { "index": 889, "file": "img/IMG_4074.webp" },
  { "index": 890, "file": "img/IMG_4075.webp" },
  { "index": 891, "file": "img/IMG_4076.webp" },
  { "index": 892, "file": "img/IMG_4077.webp" },
  { "index": 893, "file": "img/IMG_4078.webp" },
  { "index": 894, "file": "img/IMG_4079.webp" },
  { "index": 895, "file": "img/IMG_4080.webp" },
  { "index": 896, "file": "img/IMG_4081.webp" },
  { "index": 897, "file": "img/IMG_4082.webp" },
  { "index": 898, "file": "img/IMG_4083.webp" },
  { "index": 899, "file": "img/IMG_4084.webp" },
  { "index": 900, "file": "img/IMG_4085.webp" },
  { "index": 901, "file": "img/IMG_4086.webp" },
  { "index": 902, "file": "img/IMG_4087.webp" },
  { "index": 903, "file": "img/IMG_4088.webp" },
  { "index": 904, "file": "img/IMG_4089.webp" },
  { "index": 905, "file": "img/IMG_4090.webp" },
  { "index": 906, "file": "img/IMG_4091.webp" },
  { "index": 907, "file": "img/IMG_4092.webp" },
  { "index": 908, "file": "img/IMG_4093.webp" },
  { "index": 909, "file": "img/IMG_4094.webp" },
  { "index": 910, "file": "img/IMG_4095.webp" },
  { "index": 911, "file": "img/IMG_4096.webp" },
  { "index": 912, "file": "img/IMG_4097.webp" },
  { "index": 913, "file": "img/IMG_4098.webp" },
  { "index": 914, "file": "img/IMG_4099.webp" },
  { "index": 915, "file": "img/IMG_4100.webp" },
  { "index": 916, "file": "img/IMG_4101.webp" },
  { "index": 917, "file": "img/IMG_4102.webp" },
  { "index": 918, "file": "img/IMG_4103.webp" },
  { "index": 919, "file": "img/IMG_4104.webp" },
  { "index": 920, "file": "img/IMG_4105.webp" },
  { "index": 921, "file": "img/IMG_4106.webp" },
  { "index": 922, "file": "img/IMG_4107.webp" },
  { "index": 923, "file": "img/IMG_4108.webp" },
  { "index": 924, "file": "img/IMG_4109.webp" },
  { "index": 925, "file": "img/IMG_4110.webp" },
  { "index": 926, "file": "img/IMG_4111.webp" },
  { "index": 927, "file": "img/IMG_4112.webp" },
  { "index": 928, "file": "img/IMG_4113.webp" },
  { "index": 929, "file": "img/IMG_4114.webp" },
  { "index": 930, "file": "img/IMG_4115.webp" },
  { "index": 931, "file": "img/IMG_4116.webp" },
  { "index": 932, "file": "img/IMG_4117.webp" },
  { "index": 933, "file": "img/IMG_4118.webp" },
  { "index": 934, "file": "img/IMG_4119.webp" },
  { "index": 935, "file": "img/IMG_4120.webp" },
  { "index": 936, "file": "img/IMG_4121.webp" },
  { "index": 937, "file": "img/IMG_4122.webp" },
  { "index": 938, "file": "img/IMG_4123.webp" },
  { "index": 939, "file": "img/IMG_4124.webp" },
  { "index": 940, "file": "img/IMG_4125.webp" },
  { "index": 941, "file": "img/IMG_4126.webp" },
  { "index": 942, "file": "img/IMG_4127.webp" },
  { "index": 943, "file": "img/IMG_4128.webp" }
];
const photos = [];
photoCatalog.forEach(({index, file}) => { photos[index] = file; });
const visiblePhotoIndexes = photoCatalog.map(photo => photo.index);
const photoNumber = index => visiblePhotoIndexes.indexOf(index) + 1;

// Miniatura (300 px) para la cuadrícula; la foto completa se usa en el visor y la descarga
const thumbOf = (p) => p.replace(/([^/]+)$/, 'thumb/$1');
const fileOf = (p) => p.split('/').pop().replace('.webp', '').replace(/_(IA|CORREGIDA|EDITADA)$/, '');

// ── Configuración del evento (único lugar para cambiar datos del contrato) ──
const CONFIG = {
    slug:               'bodas-plata-adrian-ale',
    nombre:             (window.EVENT_CONFIG && window.EVENT_CONFIG.nombre)             || 'Adrián & Ale',
    telefono:           (window.EVENT_CONFIG && window.EVENT_CONFIG.telefono)           || '',
    fechaEvento:        (window.EVENT_CONFIG && window.EVENT_CONFIG.fechaEvento)        || new Date(2026, 11, 18, 17, 0, 0),
    limiteImpresion:    100,
    limiteInvitacion:   1,
    costoFotoAdicional: (window.EVENT_CONFIG && window.EVENT_CONFIG.costoFotoAdicional) || 15,
};

const STORAGE_KEY = 'bodas_plata_adrian_ale_photo_selections';
const KEY_FILTER   = 'jc_filter';
const KEY_SCROLL   = 'jc_scroll';
const KEY_LAST     = 'jc_last_photo';
const LIMITES = {
    impresion: CONFIG.limiteImpresion,
    invitacion: CONFIG.limiteInvitacion
};
const COSTO_FOTO_ADICIONAL = CONFIG.costoFotoAdicional;

let photoSelections = {};
let currentPhotoIndex = null;
let currentFilter = 'all';
let touchStartX = 0;
let touchStartY = 0;
let scrollPositionBeforeModal = 0;
let scrollSaveTimer = null;
let modalOpen = false;

// ========================================
// LOCAL STORAGE FUNCTIONS
// ========================================
function mostrarBannerSinSeleccion() {
    if (document.getElementById('banner-sin-sel')) return;
    if (visiblePhotoIndexes.some(index => { const sel = photoSelections[index]; return sel && (sel.ampliacion || sel.impresion || sel.invitacion || sel.descartada); })) return;
    if (CONFIG.fechaEvento > new Date()) return;
    const banner = document.createElement('div');
    banner.id = 'banner-sin-sel';
    banner.style.cssText = 'background:#78350f;color:#fcd34d;text-align:center;padding:12px 20px;font-size:.88rem;position:sticky;top:0;z-index:200;line-height:1.5;';
    banner.innerHTML = '📸 <strong>¡Tus fotos están listas!</strong> Aún no has seleccionado ninguna foto. ¡Empieza ahora! <button onclick="this.parentElement.remove()" style="margin-left:12px;background:transparent;border:1px solid #fcd34d;color:#fcd34d;padding:1px 8px;border-radius:4px;cursor:pointer;font-size:.85rem;">×</button>';
    document.body.insertBefore(banner, document.body.firstChild);
}

function loadSelections() {
    // Carga inmediata desde localStorage; selector-sb.js trae después la verdad de Supabase
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) photoSelections = JSON.parse(saved);
    } catch(e) { photoSelections = {}; }
}

function saveSelections() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(photoSelections));
    } catch(e) {
        showToast('Error al guardar. Verifica el espacio del navegador.', 'error');
    }
}

function normalizeSelection(sel) {
    return {
        ampliacion: !!(sel && sel.ampliacion),
        impresion: !!(sel && sel.impresion),
        invitacion: !!(sel && sel.invitacion),
        descartada: !!(sel && sel.descartada)
    };
}

function hasAnySelection(sel) {
    const n = normalizeSelection(sel);
    return n.ampliacion || n.impresion || n.invitacion || n.descartada;
}

function selectionsAreEqual(a, b) {
    const x = normalizeSelection(a), y = normalizeSelection(b);
    return x.ampliacion === y.ampliacion && x.impresion === y.impresion
        && x.invitacion === y.invitacion && x.descartada === y.descartada;
}

// Aplica la selección de una foto; solo sincroniza con Supabase si cambió
function setPhotoSelection(idx, sel) {
    const next = normalizeSelection(sel);
    if (selectionsAreEqual(photoSelections[idx], next)) { saveSelections(); return false; }
    if (hasAnySelection(next)) photoSelections[idx] = next;
    else delete photoSelections[idx];
    persistPhoto(idx);
    return true;
}

// Guarda (o quita) una sola foto en Supabase vía selector-sb.js
function persistPhoto(idx) {
    saveSelections();
    const sel = photoSelections[idx];
    if (sel && (sel.ampliacion || sel.impresion || sel.invitacion || sel.descartada)) {
        if (window.sbSaveSelection) window.sbSaveSelection(Number(idx), sel);
    } else if (window.sbDeleteSelection) {
        window.sbDeleteSelection(Number(idx));
    }
}

function swipeSaveAndNext() {
    if (currentPhotoIndex === null) return;
    const selectedCategories = {};
    let anySelected = false;
    document.querySelectorAll('.option-btn').forEach(btn => {
        selectedCategories[btn.dataset.category] = btn.classList.contains('selected');
        if (btn.classList.contains('selected')) anySelected = true;
    });
    setPhotoSelection(currentPhotoIndex, selectedCategories);
    updateCard(currentPhotoIndex);
    updateStats();
    updateFilterButtons();
    navigatePhoto('next');
    showToast('Guardado ✓', 'success');
}

function swipeClearAndNext() {
    if (currentPhotoIndex === null) return;
    const idx = currentPhotoIndex;
    if (photoSelections[idx]) {
        setPhotoSelection(idx, {});
        updateCard(idx);
        updateStats();
        updateFilterButtons();
    }
    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
    navigatePhoto('next');
    showToast('Selección quitada', 'success');
}

async function clearAllSelections() {
    if (confirm('¿Estás seguro de que quieres borrar TODAS las selecciones? Esta acción no se puede deshacer.')) {
        if (window.sbDeleteAll) await window.sbDeleteAll();
        photoSelections = {};
        saveSelections();
        renderGallery();
        setupLazyLoad();
        updateStats();
        updateFilterButtons();
        showToast('Todas las selecciones han sido eliminadas', 'success');
    }
}

// ========================================
// STATS FUNCTIONS
// ========================================
function getStats() {
    const stats = {
        ampliacion: 0,
        impresion: 0,
        invitacion: 0,
        descartada: 0,
        sinClasificar: visiblePhotoIndexes.length
    };

    Object.entries(photoSelections).forEach(([index, selection]) => {
        if (!photos[index]) return;
        if (selection.ampliacion) stats.ampliacion++;
        if (selection.impresion) stats.impresion++;
        if (selection.invitacion) stats.invitacion++;
        if (selection.descartada) stats.descartada++;
    });

    stats.sinClasificar = visiblePhotoIndexes.filter(index => {
        const selection = photoSelections[index] || {};
        return !selection.ampliacion && !selection.impresion && !selection.invitacion && !selection.descartada;
    }).length;

    return stats;
}

function updateStats() {
    const stats = getStats();

    document.getElementById('countImpresion').textContent =
        LIMITES.impresion ? `${stats.impresion}/${LIMITES.impresion}` : stats.impresion;
    const countAmp = document.getElementById('countAmpliacion');
    if (countAmp) countAmp.textContent = stats.ampliacion;
    document.getElementById('countInvitacion').textContent = `${stats.invitacion}/${LIMITES.invitacion}`;
    document.getElementById('countDescartada').textContent = stats.descartada;
    document.getElementById('countSinClasificar').textContent = stats.sinClasificar;

    const fotosAdicionales = Math.max(0, stats.impresion - LIMITES.impresion);
    const costoExtra = fotosAdicionales * COSTO_FOTO_ADICIONAL;

    const extraCostDisplay = document.getElementById('extraCostDisplay');
    if (extraCostDisplay) {
        if (fotosAdicionales > 0) {
            extraCostDisplay.style.display = 'block';
            document.getElementById('extraCostAmount').textContent = `$${costoExtra} MXN`;
            document.getElementById('extraCostDetail').textContent = `${fotosAdicionales} foto${fotosAdicionales > 1 ? 's' : ''} adicional${fotosAdicionales > 1 ? 'es' : ''} x $${COSTO_FOTO_ADICIONAL}`;
        } else {
            extraCostDisplay.style.display = 'none';
        }
    }

    const impresionCard = document.querySelector('.stat-card.impresion');
    if (impresionCard) {
        if (stats.impresion > LIMITES.impresion) {
            impresionCard.style.borderColor = '#ff9800';
            impresionCard.style.backgroundColor = 'rgba(255, 152, 0, 0.1)';
        } else if (stats.impresion === LIMITES.impresion) {
            impresionCard.style.borderColor = '#4caf50';
            impresionCard.style.backgroundColor = 'rgba(76, 175, 80, 0.1)';
        } else {
            impresionCard.style.borderColor = '';
            impresionCard.style.backgroundColor = '';
        }
    }
}

// ========================================
// GALLERY FUNCTIONS
// ========================================
function renderGallery() {
    const grid = document.getElementById('photosGrid');
    if (!grid) return;

    grid.innerHTML = '';

    if (visiblePhotoIndexes.length === 0) {
        grid.innerHTML = '<div class="no-photos-message">Las fotos estarán disponibles después del evento (21 de noviembre de 2026)</div>';
        return;
    }

    photos.forEach((photo, index) => {
        const selection = photoSelections[index] || {};
        const hasAny = selection.ampliacion || selection.impresion || selection.invitacion || selection.descartada;

        const card = document.createElement('div');
        card.className = 'photo-card';
        card.dataset.index = index;

        if (selection.descartada) {
            card.classList.add('has-descartada');
        } else {
            const categories = [];
            if (selection.ampliacion) categories.push('ampliacion');
            if (selection.impresion) categories.push('impresion');
            if (selection.invitacion) categories.push('invitacion');
            if (categories.length > 1) card.classList.add('has-multiple');
            else if (categories.length === 1) card.classList.add(`has-${categories[0]}`);
        }

        let badgesHTML = '';
        if (hasAny) {
            badgesHTML = '<div class="photo-badges">';
            if (selection.ampliacion) badgesHTML += '<span class="badge badge-ampliacion">🖼️ Ampliación</span>';
            if (selection.impresion) badgesHTML += '<span class="badge badge-impresion">📸 Impresión</span>';
            if (selection.invitacion) badgesHTML += '<span class="badge badge-invitacion">🖼️ Ampliación</span>';
            if (selection.descartada) badgesHTML += '<span class="badge badge-descartada">❌ Descartada</span>';
            badgesHTML += '</div>';
        }

        const displayNumber = `Foto ${photoNumber(index)}`;
        const mediaHTML = `
            <div class="photo-image-container">
                <img data-src="${thumbOf(photo)}" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'/%3E" alt="${displayNumber}" class="lazy-img">
            </div>
        `;

        card.innerHTML = `
            ${mediaHTML}
            <div class="photo-number">${displayNumber}</div>
            ${badgesHTML}
        `;

        card.addEventListener('click', () => openModal(index));
        grid.appendChild(card);
    });

    applyFilter();
}

// ========================================
// LAZY LOADER CON COLA (máx 4 concurrentes)
// ========================================
let lazyObserver = null;
let lazyQueue = [];
let lazyActive = 0;
const LAZY_MAX = 4;

function lazyLoadNext() {
    while (lazyActive < LAZY_MAX && lazyQueue.length > 0) {
        const img = lazyQueue.shift();
        if (!img.dataset.src || img.classList.contains('lazy-loaded')) continue;
        lazyActive++;
        img.onload = img.onerror = () => { lazyActive--; lazyLoadNext(); };
        img.src = img.dataset.src;
        img.classList.add('lazy-loaded');
    }
}

function setupLazyLoad() {
    if (lazyObserver) lazyObserver.disconnect();
    lazyQueue = [];
    lazyActive = 0;

    lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                lazyObserver.unobserve(img);
                if (!img.classList.contains('lazy-loaded')) {
                    lazyQueue.push(img);
                    lazyLoadNext();
                }
            }
        });
    }, { rootMargin: '300px 0px' });

    document.querySelectorAll('img.lazy-img:not(.lazy-loaded)').forEach(img => {
        lazyObserver.observe(img);
    });
}

// ========================================
// FILTER FUNCTIONS
// ========================================
function applyFilter() {
    const cards = document.querySelectorAll('.photo-card');
    cards.forEach(card => {
        const index = parseInt(card.dataset.index);
        const selection = photoSelections[index] || {};
        let show = false;
        switch (currentFilter) {
            case 'all': show = true; break;
            case 'ampliacion': show = selection.ampliacion === true; break;
            case 'impresion': show = selection.impresion === true; break;
            case 'invitacion': show = selection.invitacion === true; break;
            case 'descartada': show = selection.descartada === true; break;
            case 'sin-clasificar': show = !selection.ampliacion && !selection.impresion && !selection.invitacion && !selection.descartada; break;
        }
        card.classList.toggle('hidden', !show);
    });
}

function setFilter(filter) {
    currentFilter = filter;
    applyFilter();
    document.querySelectorAll('.btn-filter').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`[data-filter="${filter}"]`);
    if (activeBtn) activeBtn.classList.add('active');
    try { localStorage.setItem(KEY_FILTER, filter); } catch (e) {}
}

function updateFilterButtons() {
    const stats = getStats();
    const btnAll = document.getElementById('btnFilterAll');
    const btnImpresion = document.getElementById('btnFilterImpresion');
    const btnInvitacion = document.getElementById('btnFilterInvitacion');
    const btnDescartada = document.getElementById('btnFilterDescartada');
    const btnSinClasificar = document.getElementById('btnFilterSinClasificar');

    if (btnAll) btnAll.textContent = `Todas (${visiblePhotoIndexes.length})`;
    const btnAmpliacion = document.getElementById('btnFilterAmpliacion');
    if (btnAmpliacion) btnAmpliacion.textContent = `Ampliación (${stats.ampliacion})`;
    if (btnImpresion) btnImpresion.textContent = `Impresión (${stats.impresion})`;
    if (btnInvitacion) btnInvitacion.textContent = `Ampliación (${stats.invitacion})`;
    if (btnDescartada) btnDescartada.textContent = `Descartadas (${stats.descartada})`;
    if (btnSinClasificar) btnSinClasificar.textContent = `Sin Clasificar (${stats.sinClasificar})`;
}

// ========================================
// MODAL FUNCTIONS
// ========================================
function openModal(index) {
    if (!photos[index]) return;
    currentPhotoIndex = index;
    try { localStorage.setItem(KEY_LAST, index); } catch (e) {}
    const modal = document.getElementById('photoModal');
    const modalPhotoNumber = document.getElementById('modalPhotoNumber');

    const photo = photos[index];
    const displayNumber = `Foto ${photoNumber(index)}`;

    modalPhotoNumber.textContent = displayNumber;
    document.getElementById('modalImage').src = photo;
    document.getElementById('modalImage').alt = displayNumber;

    const selection = photoSelections[index] || {};
    document.querySelectorAll('.option-btn').forEach(btn => {
        const category = btn.dataset.category;
        btn.classList.toggle('selected', selection[category] === true);
    });

    modal.classList.add('active');
    updateNavigationButtons();
    modalOpen = true;
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('photoModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    modalOpen = false;
    currentPhotoIndex = null;
}

function navigatePhoto(direction) {
    if (currentPhotoIndex === null) return;
    const position = visiblePhotoIndexes.indexOf(currentPhotoIndex);
    if (position < 0 || !visiblePhotoIndexes.length) return;
    const step = direction === 'next' ? 1 : -1;
    const newIndex = visiblePhotoIndexes[(position + step + visiblePhotoIndexes.length) % visiblePhotoIndexes.length];
    saveCurrentSelections();
    openModal(newIndex);
}

function saveCurrentSelections() {
    if (currentPhotoIndex === null) return;
    const selectedCategories = {};
    let anySelected = false;
    document.querySelectorAll(".option-btn").forEach(btn => {
        const category = btn.dataset.category;
        const isSelected = btn.classList.contains("selected");
        selectedCategories[category] = isSelected;
        if (isSelected) anySelected = true;
    });
    setPhotoSelection(currentPhotoIndex, selectedCategories);
    updateStats();
    updateFilterButtons();
}

function updateNavigationButtons() {
    const btnPrev = document.getElementById("btnPrevPhoto");
    const btnNext = document.getElementById("btnNextPhoto");
    if (btnPrev && btnNext) {
        btnPrev.disabled = false;
        btnNext.disabled = false;
    }
}

function updateCard(index) {
    const card = document.querySelector(`.photo-card[data-index="${index}"]`);
    if (!card) return;
    const selection = photoSelections[index] || {};
    const hasAny = selection.ampliacion || selection.impresion || selection.invitacion || selection.descartada;
    card.className = 'photo-card';
    if (selection.descartada) {
        card.classList.add('has-descartada');
    } else {
        const cats = [];
        if (selection.ampliacion) cats.push('ampliacion');
        if (selection.impresion) cats.push('impresion');
        if (selection.invitacion) cats.push('invitacion');
        if (cats.length > 1) card.classList.add('has-multiple');
        else if (cats.length === 1) card.classList.add(`has-${cats[0]}`);
    }
    const existing = card.querySelector('.photo-badges');
    if (existing) existing.remove();
    if (hasAny) {
        const badges = document.createElement('div');
        badges.className = 'photo-badges';
        if (selection.ampliacion) badges.innerHTML += '<span class="badge badge-ampliacion">🖼️ Ampliación</span>';
            if (selection.impresion) badges.innerHTML += '<span class="badge badge-impresion">📸 Impresión</span>';
        if (selection.invitacion) badges.innerHTML += '<span class="badge badge-invitacion">🖼️ Ampliación</span>';
        if (selection.descartada) badges.innerHTML += '<span class="badge badge-descartada">❌ Descartada</span>';
        card.appendChild(badges);
    }
    let show = false;
    switch (currentFilter) {
        case 'all': show = true; break;
        case 'ampliacion': show = selection.ampliacion === true; break;
            case 'impresion': show = selection.impresion === true; break;
        case 'invitacion': show = selection.invitacion === true; break;
        case 'descartada': show = selection.descartada === true; break;
        case 'sin-clasificar': show = !selection.ampliacion && !selection.impresion && !selection.invitacion && !selection.descartada; break;
    }
    card.classList.toggle('hidden', !show);
}

function deleteCurrentSelection() {
    if (currentPhotoIndex === null) return;
    if (!confirm('¿Borrar la selección de esta foto? Se sincronizará con todos los dispositivos.')) return;
    const idx = currentPhotoIndex;
    setPhotoSelection(idx, {});
    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
    updateCard(idx);
    updateStats();
    updateFilterButtons();
    closeModal();
    showToast('Selección borrada', 'success');
}

function saveModalSelection() {
    if (currentPhotoIndex === null) return;
    const selectedCategories = {};
    let anySelected = false;
    document.querySelectorAll('.option-btn').forEach(btn => {
        const category = btn.dataset.category;
        const isSelected = btn.classList.contains('selected');
        selectedCategories[category] = isSelected;
        if (isSelected) anySelected = true;
    });
    setPhotoSelection(currentPhotoIndex, selectedCategories);
    updateCard(currentPhotoIndex);
    updateStats();
    updateFilterButtons();
    closeModal();
    showToast('Selección guardada correctamente', 'success');
}

// ========================================
// EXPORT FUNCTIONS
// ========================================
function generateTextSummary(detalle = false) {
    const stats = getStats();
    const fotosAdicionales = Math.max(0, stats.impresion - LIMITES.impresion);
    const costoExtra = fotosAdicionales * COSTO_FOTO_ADICIONAL;

    let summary = '💍 SELECCIÓN DE FOTOS - BODA ADRIÁN & ALE\n';
    summary += '═══════════════════════════════════════════════════\n\n';
    summary += `📋 SEGÚN CONTRATO:\n`;
    summary += `   📸 Impresión incluida: ${LIMITES.impresion} fotos\n\n`;
    summary += `📊 RESUMEN ACTUAL:\n`;
    summary += `   Total de fotos disponibles: ${visiblePhotoIndexes.length}\n`;
    summary += `   📸 Para impresión: ${stats.impresion}/${LIMITES.impresion} ${stats.impresion === LIMITES.impresion ? '✓' : stats.impresion > LIMITES.impresion ? '⚠️ ADICIONALES' : ''}\n`;
    summary += `   🖼️ Para ampliación: ${stats.invitacion}/${LIMITES.invitacion}\n`;
    summary += `   ❌ Descartadas: ${stats.descartada}\n`;
    summary += `   ⭕ Sin clasificar: ${stats.sinClasificar}\n\n`;

    if (fotosAdicionales > 0) {
        summary += `💰 COSTO ADICIONAL:\n`;
        summary += `   Fotos adicionales: ${fotosAdicionales}\n`;
        summary += `   Costo por foto: $${COSTO_FOTO_ADICIONAL} MXN\n`;
        summary += `   TOTAL ADICIONAL: $${costoExtra} MXN\n\n`;
    }

    if (detalle) {
        const lista = (cat) => photos.map((p, i) => ({ p, i }))
            .filter(({ i }) => photoSelections[i] && photoSelections[i][cat])
            .map(({ p, i }) => `   Foto ${photoNumber(i)} (${fileOf(p)})`).join('\n') || '   (ninguna)';
        summary += `🖼️ FOTOS PARA AMPLIACIÓN:\n${lista('ampliacion')}\n\n`;
        summary += `📸 FOTOS PARA IMPRESIÓN:\n${lista('impresion')}\n\n`;
        summary += `🖼️ FOTO PARA AMPLIACIÓN:\n${lista('invitacion')}\n\n`;
    }
    summary += `\n📅 Generado el: ${new Date().toLocaleString('es-MX')}\n`;
    return summary;
}

function copyToClipboard() {
    const summary = generateTextSummary();
    navigator.clipboard.writeText(summary).then(() => {
        showToast('Resumen copiado al portapapeles', 'success');
    }).catch(() => {
        showToast('No se pudo copiar. Selecciona el texto manualmente.', 'error');
    });
}

// ========================================
// TOAST NOTIFICATION
// ========================================
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.className = `toast ${type}`;
    setTimeout(() => { toast.classList.add('show'); }, 100);
    setTimeout(() => { toast.classList.remove('show'); }, 3000);
}

// ========================================
// EVENT LISTENERS
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
    setupLazyLoad();
    updateStats();
    updateFilterButtons();
    loadSelections();

    const savedFilter = localStorage.getItem(KEY_FILTER);
    if (savedFilter) setFilter(savedFilter);
    const savedScroll = parseInt(localStorage.getItem(KEY_SCROLL) || '0');
    if (savedScroll > 0) {
        requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, savedScroll)));
    }

    document.getElementById('btnFilterAll')?.addEventListener('click', () => setFilter('all'));
    document.getElementById('btnFilterAmpliacion')?.addEventListener('click', () => setFilter('ampliacion'));
    document.getElementById('btnFilterImpresion')?.addEventListener('click', () => setFilter('impresion'));
    [['btnFilterAll','all'],['btnFilterAmpliacion','ampliacion'],['btnFilterImpresion','impresion'],['btnFilterInvitacion','invitacion'],['btnFilterDescartada','descartada'],['btnFilterSinClasificar','sin-clasificar']]
        .forEach(([id, f]) => { const b = document.getElementById(id); if (b) b.dataset.filter = f; });
    document.getElementById('btnDeleteSelection')?.addEventListener('click', deleteCurrentSelection);
    document.getElementById('btnFilterInvitacion')?.addEventListener('click', () => setFilter('invitacion'));
    document.getElementById('btnFilterDescartada')?.addEventListener('click', () => setFilter('descartada'));
    document.getElementById('btnFilterSinClasificar')?.addEventListener('click', () => setFilter('sin-clasificar'));

    document.getElementById('btnExport')?.addEventListener('click', () => {
        const text = generateTextSummary(true);
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url  = URL.createObjectURL(blob);
        const a    = document.createElement('a');
        a.href     = url;
        a.download = 'seleccion-fotos-bodas-plata-adrian-ale.txt';
        a.click();
        URL.revokeObjectURL(url);
    });
    document.getElementById('btnShare')?.addEventListener('click', copyToClipboard);
    document.getElementById('btnClear')?.addEventListener('click', clearAllSelections);

    document.querySelector('.modal-close')?.addEventListener('click', closeModal);
    document.getElementById('btnCancelSelection')?.addEventListener('click', closeModal);
    document.getElementById('btnSaveSelection')?.addEventListener('click', saveModalSelection);

    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => btn.classList.toggle('selected'));
    });

    const photoModal = document.getElementById('photoModal');
    if (photoModal) {
        photoModal.addEventListener('click', (e) => {
            if (e.target.id === 'photoModal') closeModal();
        });
        photoModal.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }, { passive: true });
        photoModal.addEventListener('touchend', (e) => {
            const deltaX = e.changedTouches[0].clientX - touchStartX;
            const deltaY = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                if (deltaX > 0) swipeSaveAndNext();
                else swipeClearAndNext();
            }
        }, { passive: true });
    }

    document.getElementById('btnPrevPhoto')?.addEventListener('click', () => navigatePhoto('prev'));
    document.getElementById('btnNextPhoto')?.addEventListener('click', () => navigatePhoto('next'));

    // Sincronización/realtime con Supabase: js/selector-sb.js

    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('photoModal');
        if (modal && modal.classList.contains('active')) {
            if (e.key === 'Escape') closeModal();
            else if (e.key === 'Enter') saveModalSelection();
            else if (e.key === 'ArrowLeft') navigatePhoto('prev');
            else if (e.key === 'ArrowRight') navigatePhoto('next');
        }
    });
});

window.addEventListener('scroll', () => {
    if (modalOpen) return;
    clearTimeout(scrollSaveTimer);
    scrollSaveTimer = setTimeout(() => {
        try { localStorage.setItem(KEY_SCROLL, window.scrollY); } catch (e) {}
    }, 300);
}, { passive: true });

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        saveSelections();
        try { localStorage.setItem(KEY_SCROLL, window.scrollY); } catch (e) {}
    } else if (typeof window.sbRefreshSelections === 'function') {
        window.sbRefreshSelections();
    }
});

window.addEventListener('beforeunload', () => {
    saveSelections();
    try { localStorage.setItem(KEY_SCROLL, window.scrollY); } catch (e) {}
});

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// ========================================
// DOWNLOAD FUNCTIONS
// ========================================
async function downloadCurrentPhoto() {
    if (currentPhotoIndex === null) return;
    const url = photos[currentPhotoIndex];
    if (!url) return;
    const filename = fileOf(url) + '.jpg';
    showToast('Descargando...', 'success');
    try {
        const resp = await fetch(url, { mode: 'cors' });
        const blob = await resp.blob();
        let finalBlob = blob;
        if (!blob.type.includes('jpeg') && !blob.type.includes('jpg')) {
            const bmp = await createImageBitmap(blob);
            const canvas = document.createElement('canvas');
            canvas.width = bmp.width; canvas.height = bmp.height;
            canvas.getContext('2d').drawImage(bmp, 0, 0);
            finalBlob = await new Promise(function(res){ canvas.toBlob(res, 'image/jpeg', 0.95); });
        }
        const a = document.createElement('a');
        const objUrl = URL.createObjectURL(finalBlob);
        a.href = objUrl; a.download = filename;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function(){ URL.revokeObjectURL(objUrl); }, 2000);
        sbRegistrarVisita('descarga');
        showToast('Descargando ' + filename, 'success');
    } catch(e) {
        window.open(url, '_blank');
        showToast('Abriendo foto...', 'success');
    }
}

function downloadAndClose() {
    downloadCurrentPhoto();
    closeModal();
}

// Inyectar botones de descarga en el modal al cargar
(function injectDownloadButtons(){
    function tryInject(){
        var actions = document.querySelector('.modal-actions');
        if (!actions) return;
        if (document.getElementById('btnDownloadClose')) return;
        var btnDlClose = document.createElement('button');
        btnDlClose.id = 'btnDownloadClose';
        btnDlClose.className = 'btn';
        btnDlClose.textContent = '\u2B07 Descargar y Cerrar';
        btnDlClose.style.cssText = 'background:#6c5ce7;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;font-size:.85rem;margin-right:4px;';
        btnDlClose.addEventListener('click', downloadAndClose);
        var btnDl = document.createElement('button');
        btnDl.id = 'btnDownloadPhoto';
        btnDl.className = 'btn';
        btnDl.textContent = '\u2B07 JPG';
        btnDl.style.cssText = 'background:#0984e3;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;font-size:.85rem;margin-right:4px;';
        btnDl.addEventListener('click', downloadCurrentPhoto);
        actions.insertBefore(btnDlClose, actions.firstChild);
        actions.insertBefore(btnDl, btnDlClose);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tryInject);
    else tryInject();
})();
