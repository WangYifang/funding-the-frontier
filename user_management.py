# ====================================
# 5. user login and register
# ====================================
@app.route(f'{route_prefix}/login', methods=['POST'])
def login():
  username = request.json.get('username')
  password = request.json.get('password')
  print(f"username: {username}, password: {password}")
  login_status, message, email, user_id = user_login(CLIENT, username, password)
  if login_status:
    access_token = create_access_token(identity=username, expires_delta=timedelta(hours=3))
  else:
    access_token = None

  results = jsonify({
    "access_token": access_token,
    "msg": message,
    "is_authenticated": login_status,
    "email": email,
    "userID": user_id
  })
  return results

@app.route(f'{route_prefix}/register', methods=['POST'])
def register():
  username = request.json.get('username')
  password = request.json.get('password')
  email = request.json.get('email')
  register_status = user_register(CLIENT, username, password, email)
  if register_status:
    message = "An email is sent to activate your account"
    token = SERIALIZER.dumps(email, salt='email-verify')
    link = app.config['FRONTEND_URL'] + 'verify-email/' + token
    msg = Message(f'[{global_variables.system_name}] Verify Your Account', recipients=[email])
    msg.body = f'Dear {username}:\n    Please click the following link to verify your account: {link} \n\nBest regards, \n{global_variables.system_name} Team'
    msg.html = f"""<html>
                    <head></head>
                    <body>
                        <p>Dear {username},</p>
                        <p>    Please click the following link to verify your account: <a href="{link}">Verify Account</a></p>
                        <p>    If the above link cannot be used, please copy and paste it to your browser: {link}</p>
                        <p>Best regards,<br>
                        {global_variables.system_name} Team</p>
                    </body>
                    </html>"""
    MAIL.send(msg)
  else:
    message = "Username or email already registered."
  return jsonify({"msg": message, "register_status": register_status})

@app.route(f'{route_prefix}/verify_email', methods=['POST'])
def verify_email():
  try:
    token = request.json.get('token')
    email = SERIALIZER.loads(token, salt='email-verify', max_age=60)
    verify_status = user_verify(CLIENT, email)
    if verify_status:
      message = "Your account has been activated. You can login now!"
    else:
      message = "Database operation failed..."
  except SignatureExpired:
      verify_status = False
      message = "The token is expired or invalid. Ask for a new token!"

  return jsonify({"msg": message, "verify_status": verify_status})

