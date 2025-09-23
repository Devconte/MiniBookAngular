# 🔧 Configuration CORS Backend .NET

## Modifications nécessaires dans votre backend

### **1. Dans Program.cs**

**Après la ligne 21** (`builder.Services.AddAuthorization();`) **AJOUTER** :

```csharp
// CORS pour Angular
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyMethod()
              .AllowAnyHeader()
              .AllowCredentials(); // Important pour les cookies
    });
});
```

**Après la ligne 47** (`app.UseRouting();`) **AJOUTER** :

```csharp
// CORS - IMPORTANT : avant UseAuthentication
app.UseCors("AllowAngular");
```

### **2. Ajouter un endpoint pour récupérer l'utilisateur actuel**

Dans `Controllers/AccountController.cs`, **AJOUTER** :

```csharp
[HttpGet]
[Route("api/account/current")]
[Authorize]
public IActionResult GetCurrentUser()
{
    var user = _db.Users.FirstOrDefault(u => u.Email == User.FindFirst(ClaimTypes.Email)?.Value);
    if (user == null) return Unauthorized();

    return Ok(new
    {
        id = user.Id,
        userName = user.UserName,
        email = user.Email,
        role = user.Role
    });
}
```

### **3. Modifier les réponses de login (optionnel)**

Pour améliorer l'API, vous pouvez modifier le login pour retourner JSON :

```csharp
[HttpPost]
[Route("api/account/login")]
public async Task<IActionResult> ApiLogin([FromBody] LoginRequest request)
{
    var user = _db.Users.FirstOrDefault(u => u.Email == request.Email);
    if (user == null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
    {
        return Unauthorized(new { message = "Invalid email or password" });
    }

    var claims = new List<Claim>
    {
        new Claim(ClaimTypes.Name, user.UserName),
        new Claim(ClaimTypes.Email, user.Email),
        new Claim(ClaimTypes.Role, user.Role)
    };

    var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
    var principal = new ClaimsPrincipal(identity);

    await HttpContext.SignInAsync(CookieAuthenticationDefaults.AuthenticationScheme, principal);

    return Ok(new
    {
        id = user.Id,
        userName = user.UserName,
        email = user.Email,
        role = user.Role
    });
}

public class LoginRequest
{
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}
```

## 🚀 Test après modifications

1. **Relancez votre backend** : `dotnet run`
2. **Relancez Angular** : `npm start`
3. **Accédez à** : `http://localhost:4200`
4. **Vous devriez voir** : La page de login
5. **Connectez-vous** avec vos identifiants existants
6. **Profitez** de votre blog sécurisé ! 🎉
