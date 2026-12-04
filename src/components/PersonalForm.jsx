export function PersonalForm({ personal, onChange }) {
  return (
    <>
      <fieldset className="personal-info-fieldset">
        <legend>Personal Info</legend>
        <form action="" className="personal-info-form">
          <input
            type="text"
            name="name"
            id=""
            placeholder="name"
            value={personal.name}
            onChange={onChange}
          />
          <input
            type="email"
            name="email"
            value={personal.email}
            onChange={onChange}
            id=""
            placeholder="email"
          />
          <input
            type="number"
            name="phone"
            value={personal.phone}
            onChange={onChange}
            id=""
            placeholder="phone number"
          />
          <input
            type="text"
            name="linkedIn"
            value={personal.linkedIn}
            onChange={onChange}
            id=""
            placeholder="linkedIn"
          />
          <input
            type="text"
            name="github"
            value={personal.github}
            onChange={onChange}
            id=""
            placeholder="github"
          />
          <input
            type="text"
            name="location"
            value={personal.location}
            onChange={onChange}
            id=""
            placeholder="location"
          />
        </form>
      </fieldset>
    </>
  );
}
