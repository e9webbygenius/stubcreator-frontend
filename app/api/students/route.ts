
const WP_API_URL = process.env.WP_API_URL;

const STUDENTS_API =
  `${WP_API_URL}/wp-json/demo/v1/students`;

export async function GET() {
  try {
    const response = await fetch(STUDENTS_API, {
      cache: "no-store",
    });

    const data = await response.json();

    return Response.json(data, {
      status: response.status,
    });

  } catch (error) {
    return Response.json(
      {
        success: false,
        message: "WordPress connection failed",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const response = await fetch(STUDENTS_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await response.json();

    return Response.json(data, {
      status: response.status,
    });

  } catch (error) {
    return Response.json(
      {
        success: false,
        message: "Unable to connect to WordPress",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const response = await fetch(STUDENTS_API, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await response.json();

    return Response.json(data, {
      status: response.status,
    });

  } catch (error) {
    return Response.json(
      {
        success: false,
        message: "Unable to update student",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const body = await request.json();

    const response = await fetch(STUDENTS_API, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: body.id,
      }),
      cache: "no-store",
    });

    const data = await response.json();

    return Response.json(data, {
      status: response.status,
    });

  } catch (error) {
    return Response.json(
      {
        success: false,
        message: "Unable to delete student",
      },
      { status: 500 }
    );
  }
}