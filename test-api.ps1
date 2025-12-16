# API Testing Script for Language Learning App

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Language Learning API Test Suite" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

$baseUrl = "http://localhost:5001"
$token = ""

# Test 1: Health Check
Write-Host "Test 1: Health Check" -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/health" -Method GET
    Write-Host "✓ PASSED" -ForegroundColor Green
    $response | ConvertTo-Json
} catch {
    Write-Host "✗ FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 2: Get All Languages
Write-Host "Test 2: Get All Languages" -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/api/languages" -Method GET
    Write-Host "✓ PASSED - Found $($response.count) languages" -ForegroundColor Green
    $response.data | Format-Table name, code, totalLessons, totalVocabulary
} catch {
    Write-Host "✗ FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 3: Register User
Write-Host "Test 3: Register New User" -ForegroundColor Yellow
try {
    $userData = @{
        name = "Test User"
        email = "test@example.com"
        password = "password123"
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$baseUrl/api/auth/register" `
        -Method POST `
        -ContentType "application/json" `
        -Body $userData
    
    $token = $response.data.token
    Write-Host "✓ PASSED - User registered successfully" -ForegroundColor Green
    Write-Host "User ID: $($response.data.user.id)"
    Write-Host "Token: $($token.Substring(0, 20))..."
} catch {
    Write-Host "✗ FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 4: Login User
Write-Host "Test 4: Login User" -ForegroundColor Yellow
try {
    $loginData = @{
        email = "test@example.com"
        password = "password123"
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$baseUrl/api/auth/login" `
        -Method POST `
        -ContentType "application/json" `
        -Body $loginData
    
    $token = $response.data.token
    Write-Host "✓ PASSED - Login successful" -ForegroundColor Green
    Write-Host "Welcome: $($response.data.user.name)"
} catch {
    Write-Host "✗ FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 5: Get User Profile (Protected Route)
Write-Host "Test 5: Get User Profile (Protected)" -ForegroundColor Yellow
try {
    $headers = @{
        "Authorization" = "Bearer $token"
    }
    
    $response = Invoke-RestMethod -Uri "$baseUrl/api/auth/profile" `
        -Method GET `
        -Headers $headers
    
    Write-Host "✓ PASSED - Profile retrieved" -ForegroundColor Green
    Write-Host "Name: $($response.data.name)"
    Write-Host "Email: $($response.data.email)"
} catch {
    Write-Host "✗ FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 6: Get Vocabulary
Write-Host "Test 6: Get Vocabulary by Category" -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/api/vocabulary/category/greetings" -Method GET
    Write-Host "✓ PASSED - Found $($response.count) vocabulary items" -ForegroundColor Green
    $response.data | Format-Table word, translation, difficultyLevel
} catch {
    Write-Host "✗ FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 7: Get Lessons
Write-Host "Test 7: Get Daily Lessons" -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/api/lessons/daily" -Method GET
    Write-Host "✓ PASSED - Found $($response.count) daily lessons" -ForegroundColor Green
    $response.data | Format-Table title, type, level, duration
} catch {
    Write-Host "✗ FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 8: Get Quiz
Write-Host "Test 8: Get Quizzes" -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/api/quiz" -Method GET
    Write-Host "✓ PASSED - Found $($response.count) quizzes" -ForegroundColor Green
    $response.data | ForEach-Object {
        Write-Host "Quiz: $($_.title) - $($_.questions.Count) questions"
    }
} catch {
    Write-Host "✗ FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 9: Submit Quiz
Write-Host "Test 9: Submit Quiz" -ForegroundColor Yellow
try {
    # Get first quiz
    $quizResponse = Invoke-RestMethod -Uri "$baseUrl/api/quiz" -Method GET
    $quizId = $quizResponse.data[0]._id
    
    $quizData = @{
        quizId = $quizId
        answers = @(0, 2, 2, 2)  # Sample answers
        timeTaken = 45
    } | ConvertTo-Json

    $headers = @{
        "Authorization" = "Bearer $token"
    }

    $response = Invoke-RestMethod -Uri "$baseUrl/api/quiz/submit" `
        -Method POST `
        -ContentType "application/json" `
        -Headers $headers `
        -Body $quizData
    
    Write-Host "✓ PASSED - Quiz submitted" -ForegroundColor Green
    Write-Host "Score: $($response.data.score)/$($response.data.totalPoints) ($($response.data.percentage)%)"
} catch {
    Write-Host "✗ FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 10: Get Progress
Write-Host "Test 10: Get User Progress" -ForegroundColor Yellow
try {
    $headers = @{
        "Authorization" = "Bearer $token"
    }
    
    $response = Invoke-RestMethod -Uri "$baseUrl/api/user/progress" `
        -Method GET `
        -Headers $headers
    
    Write-Host "✓ PASSED - Progress retrieved" -ForegroundColor Green
    if ($response.data.Count -gt 0) {
        Write-Host "Languages learning: $($response.data.Count)"
        $response.data | ForEach-Object {
            Write-Host "  - $($_.language.name): Streak $($_.dailyStreak.current) days"
        }
    } else {
        Write-Host "No progress data yet"
    }
} catch {
    Write-Host "✗ FAILED: $_" -ForegroundColor Red
}
Write-Host ""

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Testing Complete!" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
